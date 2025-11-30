import { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } from 'discord.js';
import { deleteProduct } from '../../bot/products.js';

/**
 * /delete_product command
 * Remove a product from the shop
 */

export const data = new SlashCommandBuilder()
  .setName('delete_product')
  .setDescription('Delete a product from the shop')
  .addStringOption(option =>
    option
      .setName('id')
      .setDescription('Product ID to delete')
      .setRequired(true)
  )
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild);

export const execute = async (interaction) => {
  try {
    const id = interaction.options.getString('id');

    await interaction.deferReply({ ephemeral: true });

    await deleteProduct(id);

    const embed = new EmbedBuilder()
      .setColor(0xff0000)
      .setTitle('✅ Product Deleted')
      .addFields({
        name: 'Deleted Product ID',
        value: id,
        inline: true,
      })
      .setFooter({ text: 'Product removed successfully' });

    await interaction.editReply({ embeds: [embed] });
  } catch (error) {
    console.error('Error in delete_product command:', error);
    await interaction.editReply({
      content: `❌ Error deleting product: ${error.message}`,
    });
  }
};
