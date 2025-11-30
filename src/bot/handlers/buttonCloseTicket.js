import { EmbedBuilder } from 'discord.js';
import JsonManager from '../../utils/jsonManager.js';
import { sendLog, logTicketClosed } from '../logging.js';
import { formatTranscript } from '../tickets.js';

/**
 * Handle "Close Ticket" button click
 */

export const name = 'button_close_ticket';

export const handle = async (interaction) => {
  try {
    const channel = interaction.channel;

    // Send confirmation message
    const confirmEmbed = new EmbedBuilder()
      .setColor(0xff0000)
      .setTitle('🎫 Ticket Closing')
      .setDescription('This ticket will be closed in 10 seconds...');

    await interaction.reply({ embeds: [confirmEmbed] });

    // Wait 10 seconds then close
    setTimeout(async () => {
      try {
        // Fetch last 50 messages for transcript
        const messages = await channel.messages.fetch({ limit: 50 });
        const transcript = formatTranscript(Array.from(messages.values()));

        // Load config for log channel
        const config = await JsonManager.read('config/config.json', {});

        // Send transcript to logs if configured
        if (config.ticketLogChannelId && transcript.length > 0) {
          const logChannel = await interaction.client.channels.fetch(config.ticketLogChannelId);
          if (logChannel && logChannel.isTextBased()) {
            // Send transcript in chunks if it's too long
            const chunks = transcript.match(/[\s\S]{1,1900}/g) || [];
            for (const chunk of chunks) {
              await logChannel.send({
                content: `\`\`\`\n${chunk}\n\`\`\``,
              });
            }
          }
        }

        // Send close log
        await sendLog(interaction.client, config.ticketLogChannelId, logTicketClosed(channel.name));

        // Delete channel
        await channel.delete('Ticket closed by staff or user');
      } catch (error) {
        console.error('Error closing ticket:', error);
      }
    }, 10000);
  } catch (error) {
    console.error('Error in close_ticket button handler:', error);
    if (!interaction.replied) {
      await interaction.reply({
        content: '❌ Error closing ticket.',
        ephemeral: true,
      });
    }
  }
};
