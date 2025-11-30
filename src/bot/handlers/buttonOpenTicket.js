import { ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } from 'discord.js';

/**
 * Handle "Open Ticket" button click
 */

export const name = 'button_open_ticket';

export const handle = async (interaction) => {
  try {
    // Create modal for ticket creation
    const modal = new ModalBuilder()
      .setCustomId('modal_create_ticket')
      .setTitle('Open Support Ticket');

    const topicInput = new TextInputBuilder()
      .setCustomId('ticket_topic')
      .setLabel('Issue Topic')
      .setStyle(TextInputStyle.Short)
      .setRequired(true)
      .setMaxLength(100);

    const descriptionInput = new TextInputBuilder()
      .setCustomId('ticket_description')
      .setLabel('Describe Your Issue')
      .setStyle(TextInputStyle.Paragraph)
      .setRequired(true)
      .setMaxLength(2000);

    const firstRow = new ActionRowBuilder().addComponents(topicInput);
    const secondRow = new ActionRowBuilder().addComponents(descriptionInput);

    modal.addComponents(firstRow, secondRow);

    await interaction.showModal(modal);
  } catch (error) {
    console.error('Error in open_ticket button handler:', error);
    if (!interaction.replied) {
      await interaction.reply({
        content: '❌ Error opening ticket modal.',
        ephemeral: true,
      });
    }
  }
};
