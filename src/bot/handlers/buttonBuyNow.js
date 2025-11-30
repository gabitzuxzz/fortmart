import { ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } from 'discord.js';
import { getProduct } from '../products.js';

/**
 * Handle "Buy Now" button click
 */

export const name = 'button_buy_now';

export const handle = async (interaction, productId) => {
  try {
    console.log(`\n🛒 Buy Now button clicked`);
    console.log(`Product ID received: ${productId}`);

    // Verify product exists
    console.log(`🔍 Fetching product: ${productId}`);
    const product = await getProduct(productId);
    
    if (!product) {
      console.error(`❌ Product not found: ${productId}`);
      await interaction.reply({
        content: '❌ Product not found.',
        ephemeral: true,
      });
      return;
    }
    console.log(`✓ Product found: ${product.name}`);

    // Create text inputs
    console.log('📝 Building modal inputs...');
    const emailInput = new TextInputBuilder()
      .setCustomId('purchase_email')
      .setLabel('Your Email for Invoice')
      .setStyle(TextInputStyle.Short)
      .setRequired(true)
      .setMaxLength(255);

    const priceInput = new TextInputBuilder()
      .setCustomId('purchase_price')
      .setLabel('Offer Price (You Decide)')
      .setStyle(TextInputStyle.Short)
      .setRequired(true)
      .setMaxLength(50);

    const methodInput = new TextInputBuilder()
      .setCustomId('purchase_method')
      .setLabel('Payment Method')
      .setStyle(TextInputStyle.Short)
      .setRequired(true)
      .setMaxLength(50);

    // Create action rows
    const row1 = new ActionRowBuilder().addComponents(emailInput);
    const row2 = new ActionRowBuilder().addComponents(priceInput);
    const row3 = new ActionRowBuilder().addComponents(methodInput);

    // Create modal
    const modal = new ModalBuilder()
      .setCustomId(`modal_purchase_request:${productId}`)
      .setTitle(`Purchase: ${product.name}`)
      .addComponents(row1, row2, row3);

    console.log(`📤 Showing modal with customId: modal_purchase_request:${productId}`);
    await interaction.showModal(modal);
    console.log('✓ Modal shown successfully\n');
  } catch (error) {
    console.error('\n❌ ERROR IN BUY_NOW HANDLER:');
    console.error(`Error message: ${error.message}`);
    console.error(`Error stack: ${error.stack}\n`);
    
    if (!interaction.replied) {
      await interaction.reply({
        content: `❌ Error opening purchase modal: ${error.message}`,
        ephemeral: true,
      });
    }
  }
};
