import { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } from 'discord.js';
import { addProduct } from '../../bot/products.js';

/**
 * /add_product command
 * Add a new product to the shop
 */

export const data = new SlashCommandBuilder()
  .setName('add_product')
  .setDescription('Add a new product to the shop')
  .addStringOption(option =>
    option
      .setName('id')
      .setDescription('Unique product ID')
      .setRequired(true)
      .setMaxLength(50)
  )
  .addStringOption(option =>
    option
      .setName('name')
      .setDescription('Product name')
      .setRequired(true)
      .setMaxLength(200)
  )
  .addStringOption(option =>
    option
      .setName('description')
      .setDescription('Product description')
      .setRequired(true)
      .setMaxLength(1000)
  )
  .addStringOption(option =>
    option
      .setName('image_url')
      .setDescription('Product image URL')
      .setRequired(true)
  )
  .addIntegerOption(option =>
    option
      .setName('stock')
      .setDescription('Product stock quantity')
      .setRequired(true)
      .setMinValue(0)
  )
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild);

export const execute = async (interaction) => {
  try {
    const id = interaction.options.getString('id');
    const name = interaction.options.getString('name');
    const description = interaction.options.getString('description');
    const imageUrl = interaction.options.getString('image_url');
    const stock = interaction.options.getInteger('stock');

    await interaction.deferReply({ ephemeral: true });

    const product = await addProduct({
      id,
      name,
      description,
      imageUrl,
      stock,
    });

    const embed = new EmbedBuilder()
      .setColor(0x00ff00)
      .setTitle('✅ Product Added')
      .addFields(
        { name: 'ID', value: product.id, inline: true },
        { name: 'Name', value: product.name, inline: true },
        { name: 'Stock', value: String(product.stock), inline: true },
        { name: 'Status', value: product.status, inline: true },
        { name: 'Description', value: product.description, inline: false }
      )
      .setFooter({ text: 'Product created successfully' });

    await interaction.editReply({ embeds: [embed] });
  } catch (error) {
    console.error('Error in add_product command:', error);
    await interaction.editReply({
      content: `❌ Error adding product: ${error.message}`,
    });
  }
};
