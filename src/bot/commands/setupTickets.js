import { SlashCommandBuilder, EmbedBuilder, ButtonBuilder, ActionRowBuilder, ButtonStyle, PermissionFlagsBits } from 'discord.js';
import JsonManager from '../../utils/jsonManager.js';
import { sendLog, logConfigUpdated } from '../logging.js';

/**
 * /setup_tickets command
 * Configure the ticket system (admin only)
 */

export const data = new SlashCommandBuilder()
  .setName('setup_tickets')
  .setDescription('Configure the ticket support system (Admin only)')
  .addChannelOption(option =>
    option
      .setName('support_channel')
      .setDescription('Channel where support panel will be posted')
      .setRequired(true)
  )
  .addChannelOption(option =>
    option
      .setName('ticket_category')
      .setDescription('Category where new tickets will be created')
      .setRequired(true)
  )
  .addRoleOption(option =>
    option
      .setName('staff_role')
      .setDescription('Role that can see and handle tickets')
      .setRequired(true)
  )
  .addChannelOption(option =>
    option
      .setName('log_channel')
      .setDescription('Channel where ticket logs will be posted')
      .setRequired(true)
  )
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild);

export const execute = async (interaction) => {
  try {
    // Check permissions
    if (!interaction.member.permissions.has(PermissionFlagsBits.ManageGuild)) {
      await interaction.reply({
        content: '❌ You do not have permission to use this command.',
        ephemeral: true,
      });
      return;
    }

    const supportChannel = interaction.options.getChannel('support_channel');
    const ticketCategory = interaction.options.getChannel('ticket_category');
    const staffRole = interaction.options.getRole('staff_role');
    const logChannel = interaction.options.getChannel('log_channel');

    // Load or create config
    let config = await JsonManager.read('config/config.json', {});

    // Store old values for logging
    const oldConfig = { ...config };

    // Update config
    config.guildId = interaction.guild.id;
    config.supportPanelChannelId = supportChannel.id;
    config.ticketCategoryId = ticketCategory.id;
    config.staffRoleId = staffRole.id;
    config.ticketLogChannelId = logChannel.id;

    await JsonManager.write('config/config.json', config);

    // Send support panel to the support channel
    const supportEmbed = new EmbedBuilder()
      .setColor(0x5865F2)
      .setTitle('📋 FortMart Support')
      .setDescription(
        'Welcome to FortMart support! If you have any questions or issues, click the button below to open a support ticket.'
      )
      .addFields(
        { name: 'How it works', value: '1. Click "Open Ticket"\n2. Fill in your issue details\n3. Staff will respond ASAP' },
        { name: 'Staff Role', value: staffRole.toString() }
      )
      .setFooter({ text: 'FortMart Support System' })
      .setTimestamp();

    const openTicketButton = new ButtonBuilder()
      .setCustomId('button_open_ticket')
      .setLabel('Open Ticket')
      .setStyle(ButtonStyle.Primary)
      .setEmoji('🎫');

    const row = new ActionRowBuilder().addComponents(openTicketButton);

    await supportChannel.send({ embeds: [supportEmbed], components: [row] });

    // Send log
    await sendLog(
      interaction.client,
      logChannel.id,
      logConfigUpdated(
        'Ticket System Setup',
        'N/A',
        `Support: ${supportChannel.name}, Category: ${ticketCategory.name}, Staff: ${staffRole.name}, Logs: ${logChannel.name}`
      )
    );

    // Reply to user
    const confirmEmbed = new EmbedBuilder()
      .setColor(0x00ff00)
      .setTitle('✅ Ticket System Configured')
      .addFields(
        { name: 'Support Channel', value: supportChannel.toString(), inline: true },
        { name: 'Ticket Category', value: ticketCategory.toString(), inline: true },
        { name: 'Staff Role', value: staffRole.toString(), inline: true },
        { name: 'Log Channel', value: logChannel.toString(), inline: true }
      )
      .setFooter({ text: 'Configuration saved successfully' });

    await interaction.reply({
      embeds: [confirmEmbed],
      ephemeral: true,
    });
  } catch (error) {
    console.error('Error in setup_tickets command:', error);
    await interaction.reply({
      content: `❌ Error setting up tickets: ${error.message}`,
      ephemeral: true,
    });
  }
};
