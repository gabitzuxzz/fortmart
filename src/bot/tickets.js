import JsonManager from '../utils/jsonManager.js';
import { v4 as uuidv4 } from 'uuid';

/**
 * Ticket system utilities
 */

const STATS_FILE = 'data/stats.json';

/**
 * Initialize stats file with default values
 * @returns {Promise<Object>}
 */
export const initializeStats = async () => {
  const defaultStats = {
    totalTickets: 0,
    totalSalesRequests: 0,
    productsRequested: {}
  };
  return await JsonManager.initialize(STATS_FILE, defaultStats);
};

/**
 * Get current stats
 * @returns {Promise<Object>}
 */
export const getStats = async () => {
  return await JsonManager.read(STATS_FILE, {
    totalTickets: 0,
    totalSalesRequests: 0,
    productsRequested: {}
  });
};

/**
 * Increment total tickets count
 * @returns {Promise<void>}
 */
export const incrementTickets = async () => {
  const stats = await getStats();
  stats.totalTickets += 1;
  await JsonManager.write(STATS_FILE, stats);
};

/**
 * Increment sales requests and track product requests
 * @param {string} productId
 * @returns {Promise<void>}
 */
export const incrementSalesRequest = async (productId) => {
  const stats = await getStats();
  stats.totalSalesRequests += 1;
  
  if (!stats.productsRequested[productId]) {
    stats.productsRequested[productId] = 0;
  }
  stats.productsRequested[productId] += 1;
  
  await JsonManager.write(STATS_FILE, stats);
};

/**
 * Get top requested products
 * @param {number} limit - Number of top products to return
 * @returns {Promise<Array>}
 */
export const getTopRequestedProducts = async (limit = 3) => {
  const stats = await getStats();
  
  return Object.entries(stats.productsRequested)
    .map(([productId, count]) => ({ productId, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
};

/**
 * Generate a random short ID for tickets
 * @returns {string}
 */
export const generateTicketId = () => {
  return uuidv4().slice(0, 8).toUpperCase();
};

/**
 * Create a ticket channel name
 * @param {string} username
 * @param {boolean} isOrder - If true, creates order format
 * @param {string} productId - Required if isOrder is true
 * @returns {string}
 */
export const createTicketChannelName = (username, isOrder = false, productId = null) => {
  const sanitized = username.toLowerCase().replace(/[^a-z0-9]/g, '-').substring(0, 15);
  const ticketId = generateTicketId();

  if (isOrder && productId) {
    return `order-${productId.toLowerCase()}-${sanitized}`.substring(0, 100);
  }

  return `ticket-${sanitized}-${ticketId}`.substring(0, 100);
};

/**
 * Format messages for transcripts
 * @param {Array} messages - Discord message objects
 * @returns {string}
 */
export const formatTranscript = (messages) => {
  return messages
    .reverse()
    .map(msg => {
      const author = msg.author.username;
      const content = msg.content || '[Embed/Attachment]';
      const timestamp = msg.createdAt.toISOString();
      return `[${timestamp}] ${author}: ${content}`;
    })
    .join('\n');
};
