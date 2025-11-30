import { ButtonBuilder, ActionRowBuilder, ButtonStyle, EmbedBuilder, ChannelType } from 'discord.js';
import JsonManager from '../../utils/jsonManager.js';
import { incrementTickets, createTicketChannelName } from '../tickets.js';
import { sendLog, logTicketCreated } from '../logging.js';

/**
 * Handle ticket creation modal submission
 */

export const name = 'modal_create_ticket';

export const handle = async (interaction) => {
  try {
    const topic = interaction.fields.getTextInputValue('ticket_topic');
    const description = interaction.fields.getTextInputValue('ticket_description');

    // Load config
    const config = await JsonManager.read('config/config.json', {});
    if (!config.ticketCategoryId || !config.staffRoleId) {
      await interaction.reply({
        content: '❌ Ticket system is not configured. Please run /setup_tickets first.',
        ephemeral: true,
      });
      return;
    }

    await interaction.deferReply({ ephemeral: true });

    const guild = interaction.guild;
    const user = interaction.user;

    // Create ticket channel
    const channelName = createTicketChannelName(user.username, false);
    const channel = await guild.channels.create({
      name: channelName,
      type: ChannelType.GuildText,
      parent: config.ticketCategoryId,
      permissionOverwrites: [
        {
          id: guild.id,
          deny: ['ViewChannel'],
        },
        {
          id: user.id,
          allow: ['ViewChannel', 'SendMessages', 'ReadMessageHistory'],
        },
        {
          id: config.staffRoleId,
          allow: ['ViewChannel', 'SendMessages', 'ReadMessageHistory'],
        },
      ],
    });

    // Create ticket embed
    const ticketEmbed = new EmbedBuilder()
      .setColor(0x00ff00)
      .setTitle('🎫 Support Ticket Opened')
      .addFields(
        { name: 'User', value: `${user} (${user.id})`, inline: true },
        { name: 'Topic', value: topic, inline: true },
        { name: 'Description', value: description, inline: false },
        { name: 'Created At', value: new Date().toISOString(), inline: false }
      )
      .setFooter({ text: 'FortMart Support System' })
      .setTimestamp();

    // Create close button
    const closeButton = new ButtonBuilder()
      .setCustomId('button_close_ticket')
      .setLabel('Close Ticket')
      .setStyle(ButtonStyle.Danger);

    const row = new ActionRowBuilder().addComponents(closeButton);

    // Send ticket message
    await channel.send({ embeds: [ticketEmbed], components: [row] });

    // Update stats
    await incrementTickets();

    // Send log
    await sendLog(interaction.client, config.ticketLogChannelId, logTicketCreated(user, topic, channelName));

    await interaction.editReply({
      content: `✅ Ticket created: <#${channel.id}>`,
    });
  } catch (error) {
    console.error('Error in create_ticket modal handler:', error);
    if (!interaction.replied && !interaction.deferred) {
      await interaction.reply({
        content: '❌ Error creating ticket.',
        ephemeral: true,
      });
    } else if (interaction.deferred && !interaction.replied) {
      await interaction.editReply({
        content: '❌ Error creating ticket.',
      });
    }
  }
};
