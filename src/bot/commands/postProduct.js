import { SlashCommandBuilder, EmbedBuilder, ButtonBuilder, ActionRowBuilder, ButtonStyle, PermissionFlagsBits } from 'discord.js';
import { getProduct } from '../../bot/products.js';

/**
 * /post_product command
 * Post a product embed with buttons in a channel
 */

export const data = new SlashCommandBuilder()
  .setName('post_product')
  .setDescription('Post a product in a channel')
  .addStringOption(option =>
    option
      .setName('id')
      .setDescription('Product ID to post')
      .setRequired(true)
  )
  .addChannelOption(option =>
    option
      .setName('channel')
      .setDescription('Channel to post in')
      .setRequired(true)
  )
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild);

export const execute = async (interaction) => {
  try {
    const productId = interaction.options.getString('id');
    const channel = interaction.options.getChannel('channel');

    await interaction.deferReply({ ephemeral: true });

    const product = await getProduct(productId);
    if (!product) {
      await interaction.editReply({
        content: `❌ Product with ID "${productId}" not found.`,
      });
      return;
    }

    // Create product embed
    const productEmbed = new EmbedBuilder()
      .setColor(0x5865F2)
      .setTitle(product.name)
      .setDescription(product.description);

    // Only set image if it's a valid URL (not a local path)
    if (product.imageUrl && (product.imageUrl.startsWith('http://') || product.imageUrl.startsWith('https://'))) {
      productEmbed.setImage(product.imageUrl);
    }

    productEmbed.addFields(
      {
        name: 'Features',
        value: product.features.map(f => `• ${f}`).join('\n'),
        inline: false,
      },
      { name: 'Status', value: product.status, inline: true },
      { name: 'Stock', value: String(product.stock), inline: true }
    )
      .setFooter({ text: `Product ID: ${product.id} | FortMart Shop` })
      .setTimestamp();

    // Create buttons - use correct customId format
    const checkAvailabilityButton = new ButtonBuilder()
      .setCustomId(`checkAvailability_${productId}`)
      .setLabel('Check Availability')
      .setStyle(ButtonStyle.Secondary)
      .setEmoji('🔍');

    const buyNowButton = new ButtonBuilder()
      .setCustomId(`buyNow_${productId}`)
      .setLabel('Buy Now')
      .setStyle(ButtonStyle.Success)
      .setEmoji('🛒');

    const row = new ActionRowBuilder().addComponents(checkAvailabilityButton, buyNowButton);

    // Post to channel
    await channel.send({ embeds: [productEmbed], components: [row] });

    await interaction.editReply({
      content: `✅ Product posted in ${channel.toString()}`,
    });
  } catch (error) {
    console.error('Error in post_product command:', error);
    await interaction.editReply({
      content: `❌ Error posting product: ${error.message}`,
    });
  }
};
