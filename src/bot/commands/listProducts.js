import { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } from 'discord.js';
import { getProducts } from '../../bot/products.js';

/**
 * /list_products command
 * List all products
 */

export const data = new SlashCommandBuilder()
  .setName('list_products')
  .setDescription('List all products in the shop')
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild);

export const execute = async (interaction) => {
  try {
    await interaction.deferReply({ ephemeral: true });

    const products = await getProducts();

    if (products.length === 0) {
      await interaction.editReply({
        content: 'No products found in the shop.',
      });
      return;
    }

    // Create embed
    const embed = new EmbedBuilder()
      .setColor(0x5865F2)
      .setTitle(`📦 Product List (${products.length} total)`)
      .setFooter({ text: 'FortMart Shop' })
      .setTimestamp();

    // Add products as fields (limit to 25 fields per embed)
    const displayProducts = products.slice(0, 25);
    for (const product of displayProducts) {
      embed.addFields({
        name: `${product.name} (${product.id})`,
        value: `Stock: **${product.stock}** | Status: \`${product.status}\``,
        inline: false,
      });
    }

    if (products.length > 25) {
      embed.setDescription(`Showing 25 of ${products.length} products.`);
    }

    await interaction.editReply({ embeds: [embed] });
  } catch (error) {
    console.error('Error in list_products command:', error);
    await interaction.editReply({
      content: `❌ Error listing products: ${error.message}`,
    });
  }
};
