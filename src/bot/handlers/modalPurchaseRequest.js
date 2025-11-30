import { EmbedBuilder, ChannelType } from 'discord.js';
import JsonManager from '../../utils/jsonManager.js';
import { incrementSalesRequest, createTicketChannelName } from '../tickets.js';
import { getProduct } from '../products.js';
import { sendLog, logPurchaseRequest } from '../logging.js';

/**
 * Handle purchase request modal submission
 */

export const name = 'modal_purchase_request';

export const handle = async (interaction, productId) => {
  try {
    console.log(`\n📋 Modal submitted with customId: ${interaction.customId}`);
    console.log(`📦 Product ID from modal: ${productId}`);

    // Get field values
    const email = interaction.fields.getTextInputValue('purchase_email');
    const offeredPrice = interaction.fields.getTextInputValue('purchase_price');
    const paymentMethod = interaction.fields.getTextInputValue('purchase_method');

    console.log(`✉️  Email: ${email}`);
    console.log(`💰 Price: ${offeredPrice}`);
    console.log(`💳 Method: ${paymentMethod}`);

    // Validate inputs
    if (!email || !offeredPrice || !paymentMethod) {
      console.warn('❌ Missing required fields in modal submission');
      await interaction.reply({
        content: '❌ Please fill in all required fields.',
        ephemeral: true,
      });
      return;
    }

    // Load config
    console.log('⚙️  Loading config...');
    const config = await JsonManager.read('config/config.json', {});
    console.log(`✓ Config loaded: ${JSON.stringify(config)}`);
    
    if (!config.ticketCategoryId || !config.staffRoleId) {
      console.error('❌ Config missing ticketCategoryId or staffRoleId');
      await interaction.reply({
        content: '❌ Purchase system is not configured. Please contact an admin.',
        ephemeral: true,
      });
      return;
    }

    // Get product
    console.log(`🔍 Getting product with ID: ${productId}`);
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

    console.log('⏳ Deferring reply...');
    await interaction.deferReply({ ephemeral: true });

    const guild = interaction.guild;
    const user = interaction.user;
    console.log(`👤 User: ${user.username} (${user.id})`);
    console.log(`🏢 Guild: ${guild.name} (${guild.id})`);

    // Create order channel
    console.log('🔨 Creating ticket channel...');
    const channelName = createTicketChannelName(user.username, true, productId);
    console.log(`📝 Channel name: ${channelName}`);
    
    const channel = await guild.channels.create({
      name: channelName,
      type: ChannelType.GuildText,
      parent: config.ticketCategoryId,
      permissionOverwrites: [
        {
          id: guild.id,
          deny: ['ViewChannel'],
        },
        {
          id: user.id,
          allow: ['ViewChannel', 'SendMessages', 'ReadMessageHistory'],
        },
        {
          id: config.staffRoleId,
          allow: ['ViewChannel', 'SendMessages', 'ReadMessageHistory'],
        },
      ],
    });
    console.log(`✓ Channel created: #${channel.name} (${channel.id})`);

    // Create purchase embed
    console.log('📊 Creating purchase embed...');
    const staffRole = await guild.roles.fetch(config.staffRoleId);
    const purchaseEmbed = new EmbedBuilder()
      .setColor(0x0099ff)
      .setTitle('🛒 New Purchase Request')
      .addFields(
        { name: 'Product ID', value: productId || 'N/A', inline: true },
        { name: 'Product Name', value: product.name || 'N/A', inline: true },
        { name: 'Buyer', value: user.toString(), inline: false },
        { name: 'Buyer Email', value: email || 'N/A', inline: true },
        { name: 'Offered Price', value: offeredPrice || 'N/A', inline: true },
        { name: 'Payment Method', value: paymentMethod || 'N/A', inline: true },
        {
          name: 'Features',
          value: product.features && product.features.length > 0 ? product.features.map(f => `• ${f}`).join('\n') : 'N/A',
          inline: false,
        },
        { name: 'Status', value: 'Pending staff response', inline: false },
        { name: 'Created At', value: new Date().toISOString(), inline: false }
      )
      .setFooter({ text: 'FortMart Sales System' })
      .setTimestamp();
    console.log('✓ Embed created');

    // Send purchase message with staff mention
    console.log('📤 Sending message to channel...');
    const mention = staffRole ? staffRole.toString() : 'Staff';
    await channel.send({ content: `${mention} - New purchase request!`, embeds: [purchaseEmbed] });
    console.log('✓ Message sent');

    // Update stats
    console.log('📈 Incrementing sales stats...');
    await incrementSalesRequest(productId);
    console.log('✓ Stats updated');

    // Send log
    console.log('📝 Sending log...');
    await sendLog(interaction.client, config.ticketLogChannelId, 
      logPurchaseRequest(user, productId, product.name, email, offeredPrice, paymentMethod)
    );
    console.log('✓ Log sent');

    console.log('✅ Purchase request completed successfully!\n');
    await interaction.editReply({
      content: `✅ Purchase request created: <#${channel.id}>\nStaff will respond soon!`,
    });
  } catch (error) {
    console.error('\n❌ ERROR IN PURCHASE_REQUEST HANDLER:');
    console.error(`Error message: ${error.message}`);
    console.error(`Error stack: ${error.stack}\n`);
    
    if (!interaction.replied && !interaction.deferred) {
      await interaction.reply({
        content: `❌ Error creating purchase request: ${error.message}`,
        ephemeral: true,
      });
    } else if (interaction.deferred && !interaction.replied) {
      await interaction.editReply({
        content: `❌ Error creating purchase request: ${error.message}`,
      });
    }
  }
};
