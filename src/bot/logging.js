import { EmbedBuilder } from 'discord.js';
import JsonManager from '../utils/jsonManager.js';

/**
 * Logging system for FortMart bot
 * Sends formatted embeds to the configured log channel
 */

export const sendLog = async (client, logChannelId, embed) => {
  try {
    if (!logChannelId) return;
    const channel = await client.channels.fetch(logChannelId);
    if (channel && channel.isTextBased()) {
      await channel.send({ embeds: [embed] });
    }
  } catch (error) {
    console.error('Error sending log embed:', error.message);
  }
};

export const logTicketCreated = (user, topic, ticketChannelName) => {
  return new EmbedBuilder()
    .setColor(0x00ff00)
    .setTitle('🎫 Ticket Created')
    .addFields(
      { name: 'User', value: `${user.username} (${user.id})`, inline: true },
      { name: 'Topic', value: topic, inline: true },
      { name: 'Channel', value: `#${ticketChannelName}`, inline: false },
      { name: 'Time', value: new Date().toISOString(), inline: false }
    )
    .setFooter({ text: 'FortMart Support System' })
    .setTimestamp();
};

export const logTicketClosed = (channelName) => {
  return new EmbedBuilder()
    .setColor(0xff0000)
    .setTitle('🎫 Ticket Closed')
    .addFields(
      { name: 'Channel', value: `#${channelName}`, inline: false },
      { name: 'Time', value: new Date().toISOString(), inline: false }
    )
    .setFooter({ text: 'FortMart Support System' })
    .setTimestamp();
};

export const logPurchaseRequest = (user, productId, productName, email, offeredPrice, paymentMethod) => {
  return new EmbedBuilder()
    .setColor(0x0099ff)
    .setTitle('🛒 Purchase Request Created')
    .addFields(
      { name: 'Product ID', value: productId, inline: true },
      { name: 'Product Name', value: productName, inline: true },
      { name: 'Buyer', value: `${user.username} (${user.id})`, inline: false },
      { name: 'Buyer Email', value: email, inline: true },
      { name: 'Offered Price', value: offeredPrice, inline: true },
      { name: 'Payment Method', value: paymentMethod, inline: true },
      { name: 'Time', value: new Date().toISOString(), inline: false }
    )
    .setFooter({ text: 'FortMart Sales System' })
    .setTimestamp();
};

export const logConfigUpdated = (configKey, oldValue, newValue) => {
  return new EmbedBuilder()
    .setColor(0xffaa00)
    .setTitle('⚙️ Configuration Updated')
    .addFields(
      { name: 'Key', value: configKey, inline: true },
      { name: 'Old Value', value: String(oldValue), inline: true },
      { name: 'New Value', value: String(newValue), inline: true },
      { name: 'Time', value: new Date().toISOString(), inline: false }
    )
    .setFooter({ text: 'FortMart System' })
    .setTimestamp();
};
