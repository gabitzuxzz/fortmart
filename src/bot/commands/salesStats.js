import { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } from 'discord.js';
import { getStats, getTopRequestedProducts } from '../../bot/tickets.js';

/**
 * /sales_stats command
 * Show sales and ticket statistics
 */

export const data = new SlashCommandBuilder()
  .setName('sales_stats')
  .setDescription('View sales and ticket statistics')
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild);

export const execute = async (interaction) => {
  try {
    await interaction.deferReply({ ephemeral: true });

    const stats = await getStats();
    const topProducts = await getTopRequestedProducts(3);

    const embed = new EmbedBuilder()
      .setColor(0x0099ff)
      .setTitle('📊 FortMart Statistics')
      .addFields(
        { name: 'Total Tickets', value: String(stats.totalTickets), inline: true },
        { name: 'Total Sales Requests', value: String(stats.totalSalesRequests), inline: true },
        { name: 'Unique Products Requested', value: String(Object.keys(stats.productsRequested).length), inline: true }
      )
      .setFooter({ text: 'FortMart Analytics' })
      .setTimestamp();

    // Add top products
    if (topProducts.length > 0) {
      const topProductsText = topProducts
        .map((p, i) => `${i + 1}. **${p.productId}** - ${p.count} requests`)
        .join('\n');
      embed.addFields({
        name: '🔥 Top Requested Products',
        value: topProductsText,
        inline: false,
      });
    }

    await interaction.editReply({ embeds: [embed] });
  } catch (error) {
    console.error('Error in sales_stats command:', error);
    await interaction.editReply({
      content: `❌ Error fetching statistics: ${error.message}`,
    });
  }
};
