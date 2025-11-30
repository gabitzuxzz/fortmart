import JsonManager from '../utils/jsonManager.js';
import { v4 as uuidv4 } from 'uuid';

/**
 * Product management utilities
 */

const PRODUCTS_FILE = 'data/products.json';

/**
 * Get all products from storage
 * @returns {Promise<Array>}
 */
export const getProducts = async () => {
  return await JsonManager.read(PRODUCTS_FILE, []);
};

/**
 * Get a single product by ID
 * @param {string} productId
 * @returns {Promise<Object|null>}
 */
export const getProduct = async (productId) => {
  const products = await getProducts();
  return products.find(p => p.id === productId) || null;
};

/**
 * Add a new product
 * @param {Object} productData
 * @returns {Promise<Object>}
 */
export const addProduct = async (productData) => {
  const products = await getProducts();
  
  // Check if product already exists
  if (products.find(p => p.id === productData.id)) {
    throw new Error(`Product with ID "${productData.id}" already exists.`);
  }

  const newProduct = {
    id: productData.id,
    name: productData.name,
    description: productData.description,
    imageUrl: productData.imageUrl,
    features: productData.features || [
      'Email Changeable',
      'Full Access',
      'All Platforms Linkable'
    ],
    stock: productData.stock || 0,
    status: productData.status || 'available',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  products.push(newProduct);
  await JsonManager.write(PRODUCTS_FILE, products);
  return newProduct;
};

/**
 * Update an existing product
 * @param {string} productId
 * @param {Object} updates
 * @returns {Promise<Object>}
 */
export const updateProduct = async (productId, updates) => {
  const products = await getProducts();
  const index = products.findIndex(p => p.id === productId);

  if (index === -1) {
    throw new Error(`Product with ID "${productId}" not found.`);
  }

  const product = products[index];
  products[index] = {
    ...product,
    ...updates,
    id: product.id, // Don't allow ID changes
    createdAt: product.createdAt,
    updatedAt: new Date().toISOString()
  };

  await JsonManager.write(PRODUCTS_FILE, products);
  return products[index];
};

/**
 * Delete a product
 * @param {string} productId
 * @returns {Promise<void>}
 */
export const deleteProduct = async (productId) => {
  let products = await getProducts();
  const initialLength = products.length;
  
  products = products.filter(p => p.id !== productId);

  if (products.length === initialLength) {
    throw new Error(`Product with ID "${productId}" not found.`);
  }

  await JsonManager.write(PRODUCTS_FILE, products);
};

/**
 * Update product stock
 * @param {string} productId
 * @param {number} newStock
 * @returns {Promise<Object>}
 */
export const updateStock = async (productId, newStock) => {
  const product = await getProduct(productId);
  if (!product) {
    throw new Error(`Product with ID "${productId}" not found.`);
  }

  const updates = { stock: newStock };
  if (newStock === 0) {
    updates.status = 'out_of_stock';
  }

  return await updateProduct(productId, updates);
};

/**
 * Update product status
 * @param {string} productId
 * @param {string} status - available | out_of_stock | coming_soon | paused
 * @returns {Promise<Object>}
 */
export const updateStatus = async (productId, status) => {
  const validStatuses = ['available', 'out_of_stock', 'coming_soon', 'paused'];
  
  if (!validStatuses.includes(status)) {
    throw new Error(`Invalid status. Must be one of: ${validStatuses.join(', ')}`);
  }

  const product = await getProduct(productId);
  if (!product) {
    throw new Error(`Product with ID "${productId}" not found.`);
  }

  return await updateProduct(productId, { status });
};

/**
 * Check if product is available for purchase
 * @param {string} productId
 * @returns {Promise<boolean>}
 */
export const isProductAvailable = async (productId) => {
  const product = await getProduct(productId);
  if (!product) return false;
  return product.status === 'available' && product.stock > 0;
};

/**
 * Build product availability message
 * @param {string} productId
 * @returns {Promise<string>}
 */
export const getAvailabilityMessage = async (productId) => {
  const product = await getProduct(productId);
  
  if (!product) {
    return '❌ Product not found.';
  }

  if (product.status === 'coming_soon') {
    return '🔜 This product is coming soon!';
  }

  if (product.status === 'paused') {
    return '⏸️ This product is currently paused.';
  }

  if (product.status === 'out_of_stock' || product.stock === 0) {
    return '❌ This product is currently out of stock.';
  }

  return `✅ This product is currently available. (${product.stock} in stock)`;
};
