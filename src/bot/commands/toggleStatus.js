import { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } from 'discord.js';
import { updateStatus } from '../../bot/products.js';

/**
 * /toggle_status command
 * Change product status
 */

export const data = new SlashCommandBuilder()
  .setName('toggle_status')
  .setDescription('Change product status')
  .addStringOption(option =>
    option
      .setName('id')
      .setDescription('Product ID')
      .setRequired(true)
  )
  .addStringOption(option =>
    option
      .setName('status')
      .setDescription('New status')
      .setRequired(true)
      .addChoices(
        { name: 'Available', value: 'available' },
        { name: 'Out of Stock', value: 'out_of_stock' },
        { name: 'Coming Soon', value: 'coming_soon' },
        { name: 'Paused', value: 'paused' }
      )
  )
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild);

export const execute = async (interaction) => {
  try {
    const id = interaction.options.getString('id');
    const status = interaction.options.getString('status');

    await interaction.deferReply({ ephemeral: true });

    const product = await updateStatus(id, status);

    const embed = new EmbedBuilder()
      .setColor(0x00ff00)
      .setTitle('✅ Status Updated')
      .addFields(
        { name: 'Product ID', value: product.id, inline: true },
        { name: 'New Status', value: product.status, inline: true }
      )
      .setFooter({ text: 'Status updated successfully' });

    await interaction.editReply({ embeds: [embed] });
  } catch (error) {
    console.error('Error in toggle_status command:', error);
    await interaction.editReply({
      content: `❌ Error updating status: ${error.message}`,
    });
  }
};
