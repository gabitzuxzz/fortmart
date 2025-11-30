import { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } from 'discord.js';
import { updateProduct } from '../../bot/products.js';

/**
 * /edit_product command
 * Edit an existing product
 */

export const data = new SlashCommandBuilder()
  .setName('edit_product')
  .setDescription('Edit an existing product')
  .addStringOption(option =>
    option
      .setName('id')
      .setDescription('Product ID to edit')
      .setRequired(true)
      .setMaxLength(50)
  )
  .addStringOption(option =>
    option
      .setName('name')
      .setDescription('New product name')
      .setRequired(false)
      .setMaxLength(200)
  )
  .addStringOption(option =>
    option
      .setName('description')
      .setDescription('New product description')
      .setRequired(false)
      .setMaxLength(1000)
  )
  .addStringOption(option =>
    option
      .setName('image_url')
      .setDescription('New product image URL')
      .setRequired(false)
  )
  .addIntegerOption(option =>
    option
      .setName('stock')
      .setDescription('New stock quantity')
      .setRequired(false)
      .setMinValue(0)
  )
  .addStringOption(option =>
    option
      .setName('status')
      .setDescription('New status')
      .setRequired(false)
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
    const name = interaction.options.getString('name');
    const description = interaction.options.getString('description');
    const imageUrl = interaction.options.getString('image_url');
    const stock = interaction.options.getInteger('stock');
    const status = interaction.options.getString('status');

    await interaction.deferReply({ ephemeral: true });

    const updates = {};
    if (name) updates.name = name;
    if (description) updates.description = description;
    if (imageUrl) updates.imageUrl = imageUrl;
    if (stock !== null) updates.stock = stock;
    if (status) updates.status = status;

    const product = await updateProduct(id, updates);

    const embed = new EmbedBuilder()
      .setColor(0x00ff00)
      .setTitle('✅ Product Updated')
      .addFields(
        { name: 'ID', value: product.id, inline: true },
        { name: 'Name', value: product.name, inline: true },
        { name: 'Stock', value: String(product.stock), inline: true },
        { name: 'Status', value: product.status, inline: true }
      )
      .setFooter({ text: 'Product updated successfully' });

    await interaction.editReply({ embeds: [embed] });
  } catch (error) {
    console.error('Error in edit_product command:', error);
    await interaction.editReply({
      content: `❌ Error editing product: ${error.message}`,
    });
  }
};
