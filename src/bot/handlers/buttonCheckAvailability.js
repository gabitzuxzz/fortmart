import { getAvailabilityMessage } from '../products.js';

/**
 * Handle "Check Availability" button click
 */

export const name = 'button_check_availability';

export const handle = async (interaction, productId) => {
  try {
    const message = await getAvailabilityMessage(productId);
    await interaction.reply({
      content: message,
      ephemeral: true,
    });
  } catch (error) {
    console.error('Error in check_availability button handler:', error);
    if (!interaction.replied) {
      await interaction.reply({
        content: '❌ Error checking product availability.',
        ephemeral: true,
      });
    }
  }
};
