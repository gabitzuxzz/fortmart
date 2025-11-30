import { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } from 'discord.js';
import { updateStock } from '../../bot/products.js';

/**
 * /set_stock command
 * Update product stock quantity
 */

export const data = new SlashCommandBuilder()
  .setName('set_stock')
  .setDescription('Update product stock')
  .addStringOption(option =>
    option
      .setName('id')
      .setDescription('Product ID')
      .setRequired(true)
  )
  .addIntegerOption(option =>
    option
      .setName('stock')
      .setDescription('New stock quantity')
      .setRequired(true)
      .setMinValue(0)
  )
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild);

export const execute = async (interaction) => {
  try {
    const id = interaction.options.getString('id');
    const stock = interaction.options.getInteger('stock');

    await interaction.deferReply({ ephemeral: true });

    const product = await updateStock(id, stock);

    const embed = new EmbedBuilder()
      .setColor(0x00ff00)
      .setTitle('✅ Stock Updated')
      .addFields(
        { name: 'Product ID', value: product.id, inline: true },
        { name: 'New Stock', value: String(product.stock), inline: true },
        { name: 'Status', value: product.status, inline: true }
      )
      .setFooter({ text: 'Stock updated successfully' });

    await interaction.editReply({ embeds: [embed] });
  } catch (error) {
    console.error('Error in set_stock command:', error);
    await interaction.editReply({
      content: `❌ Error updating stock: ${error.message}`,
    });
  }
};
