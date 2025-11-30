import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { ButtonBuilder, ActionRowBuilder, ButtonStyle, EmbedBuilder } from 'discord.js';
import { requireAuth } from '../middleware/auth.js';
import { getProducts, getProduct, addProduct, updateProduct, deleteProduct } from '../../bot/products.js';
import { renderProductsList, renderProductForm } from '../views/products.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Configure multer for image uploads
const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, path.join(__dirname, '../../..', 'uploads'));
    },
    filename: (req, file, cb) => {
      const uniqueName = `product-${Date.now()}-${Math.random().toString(36).substr(2, 9)}${path.extname(file.originalname)}`;
      cb(null, uniqueName);
    }
  }),
  fileFilter: (req, file, cb) => {
    const allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  },
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

const router = express.Router();

/**
 * List all products
 */
router.get('/', requireAuth, async (req, res) => {
  try {
    const products = await getProducts();
    const html = renderProductsList(products);
    res.send(html);
  } catch (error) {
    console.error('Error listing products:', error);
    res.status(500).send('❌ Error loading products');
  }
});

/**
 * Show create product form
 */
router.get('/create', requireAuth, (req, res) => {
  try {
    const client = req.app.locals.client;
    if (!client) {
      return res.status(500).send('❌ Discord bot not connected');
    }

    // Get all guilds and channels
    const guilds = Array.from(client.guilds.cache.values()).map(guild => ({
      id: guild.id,
      name: guild.name,
      channels: guild.channels.cache
        .filter(ch => ch.type === 0) // Text channels only
        .map(ch => ({
          id: ch.id,
          name: ch.name
        }))
    }));

    const html = renderProductForm(null, null, guilds);
    res.send(html);
  } catch (error) {
    console.error('Error showing create form:', error);
    res.status(500).send('❌ Error loading form');
  }
});

/**
 * Create new product
 */
router.post('/create', requireAuth, upload.single('imageFile'), async (req, res) => {
  try {
    const { id, name, description, imageUrl, stock, status, features, defaultChannel } = req.body;

    // Use uploaded image or provided URL
    let finalImageUrl = imageUrl;
    if (req.file) {
      finalImageUrl = `/uploads/${req.file.filename}`;
    }

    if (!finalImageUrl) {
      return res.status(400).send(renderProductForm(null, 'Please provide an image URL or upload an image', []));
    }

    // Parse features from textarea
    const featuresList = features
      ? features.split('\n').map(f => f.trim()).filter(f => f)
      : ['Email Changeable', 'Full Access', 'All Platforms Linkable'];

    await addProduct({
      id,
      name,
      description,
      imageUrl: finalImageUrl,
      stock: parseInt(stock) || 0,
      status: status || 'available',
      features: featuresList,
      defaultChannel: defaultChannel || null,
    });

    res.redirect('/products');
  } catch (error) {
    console.error('Error creating product:', error);
    const html = renderProductForm(null, error.message, []);
    res.status(400).send(html);
  }
});

/**
 * Show edit product form
 */
router.get('/edit/:id', requireAuth, async (req, res) => {
  try {
    const product = await getProduct(req.params.id);
    if (!product) {
      return res.status(404).send('❌ Product not found');
    }

    const client = req.app.locals.client;
    if (!client) {
      return res.status(500).send('❌ Discord bot not connected');
    }

    // Get all guilds and channels
    const guilds = Array.from(client.guilds.cache.values()).map(guild => ({
      id: guild.id,
      name: guild.name,
      channels: guild.channels.cache
        .filter(ch => ch.type === 0) // Text channels only
        .map(ch => ({
          id: ch.id,
          name: ch.name
        }))
    }));

    const html = renderProductForm(product, null, guilds);
    res.send(html);
  } catch (error) {
    console.error('Error showing edit form:', error);
    res.status(500).send('❌ Error loading form');
  }
});

/**
 * Update existing product
 */
router.post('/edit/:id', requireAuth, upload.single('imageFile'), async (req, res) => {
  try {
    const { name, description, imageUrl, stock, status, features, defaultChannel } = req.body;

    // Use uploaded image, provided URL, or keep existing
    let finalImageUrl = imageUrl;
    if (req.file) {
      finalImageUrl = `/uploads/${req.file.filename}`;
    }

    // Parse features from textarea
    const featuresList = features
      ? features.split('\n').map(f => f.trim()).filter(f => f)
      : ['Email Changeable', 'Full Access', 'All Platforms Linkable'];

    await updateProduct(req.params.id, {
      name,
      description,
      imageUrl: finalImageUrl,
      stock: parseInt(stock) || 0,
      status: status || 'available',
      features: featuresList,
      defaultChannel: defaultChannel || null,
    });

    res.redirect('/products');
  } catch (error) {
    console.error('Error updating product:', error);
    const product = await getProduct(req.params.id);
    const html = renderProductForm(product, error.message, []);
    res.status(400).send(html);
  }
});

/**
 * Delete product
 */
router.get('/delete/:id', requireAuth, async (req, res) => {
  try {
    await deleteProduct(req.params.id);
    res.redirect('/products');
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).send('❌ Error deleting product');
  }
});

/**
 * Show product post form (select channel and post)
 */
router.get('/post/:id', requireAuth, async (req, res) => {
  try {
    const product = await getProduct(req.params.id);
    if (!product) {
      return res.status(404).send('❌ Product not found');
    }

    const client = req.app.locals.client;
    if (!client) {
      return res.status(500).send('❌ Discord bot not connected');
    }

    // Get all guilds and channels
    const guilds = Array.from(client.guilds.cache.values()).map(guild => ({
      id: guild.id,
      name: guild.name,
      channels: guild.channels.cache
        .filter(ch => ch.type === 0) // Text channels only
        .map(ch => ({
          id: ch.id,
          name: ch.name
        }))
    }));

    // Build channel options
    let channelOptions = '<option value="">Select a channel...</option>';
    guilds.forEach(guild => {
      guild.channels.forEach(ch => {
        const isSelected = product && product.defaultChannel === ch.id ? 'selected' : '';
        channelOptions += `<option value="${ch.id}" ${isSelected}>#${ch.name} (${guild.name})</option>`;
      });
    });

    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Post Product - FortMart Admin</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body {
            background: linear-gradient(135deg, #1f2937 0%, #111827 100%);
        }
    </style>
</head>
<body class="text-gray-100 min-h-screen flex items-center justify-center px-4">
    <div class="bg-gray-800 rounded-lg border border-gray-700 p-8 max-w-md w-full">
        <h1 class="text-2xl font-bold mb-6">📤 Post Product to Discord</h1>
        
        <div class="bg-gray-700 rounded p-4 mb-6">
            <p class="text-sm text-gray-300"><strong>Product:</strong> ${product.name}</p>
            <p class="text-sm text-gray-300"><strong>ID:</strong> ${product.id}</p>
        </div>

        <form method="POST" action="/products/post/${product.id}" class="space-y-4">
            <div>
                <label class="block text-sm font-medium mb-2">Select Channel</label>
                <select 
                    name="channelId" 
                    required
                    class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                >
                    ${channelOptions}
                </select>
                <p class="text-gray-400 text-xs mt-1">Choose where to post the embed</p>
            </div>

            <div class="flex gap-2">
                <button 
                    type="submit" 
                    class="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition"
                >
                    📤 Send Embed
                </button>
                <a 
                    href="/products" 
                    class="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded transition text-center"
                >
                    Cancel
                </a>
            </div>
        </form>
    </div>
</body>
</html>
    `);
  } catch (error) {
    console.error('Error showing post form:', error);
    res.status(500).send('❌ Error loading form');
  }
});

/**
 * Post product to Discord channel
 */
router.post('/post/:id', requireAuth, async (req, res) => {
  try {
    const { channelId } = req.body;
    const productId = req.params.id;

    if (!channelId) {
      return res.status(400).send('❌ Channel ID is required');
    }

    // Get product data
    const product = await getProduct(productId);
    if (!product) {
      return res.status(404).send('❌ Product not found');
    }

    // Get Discord client from app
    const client = req.app.locals.client;
    if (!client) {
      return res.status(500).send('❌ Discord bot not connected');
    }

    // Get the channel
    const channel = await client.channels.fetch(channelId).catch(err => null);
    if (!channel || !channel.isTextBased()) {
      return res.status(400).send('❌ Invalid channel ID or channel is not a text channel');
    }

    // Create product embed with premium design
    const statusColors = {
      available: 0x00ff00,
      out_of_stock: 0xff0000,
      coming_soon: 0x3498db,
      paused: 0x808080
    };

    const embed = new EmbedBuilder()
      .setAuthor({ name: '🛍️ FortMart' })
      .setTitle(product.name)
      .setDescription(product.description);
    
    // Only set image if URL is valid
    if (product.imageUrl && (product.imageUrl.startsWith('http://') || product.imageUrl.startsWith('https://'))) {
      embed.setImage(product.imageUrl);
    }

    embed
      .addFields([
        {
          name: '⭐ Features',
          value: product.features.map(f => `• ${f}`).join('\n'),
          inline: false
        },
        {
          name: '📦 Stock',
          value: product.stock > 0 ? `**${product.stock}** in stock` : '**OUT OF STOCK**',
          inline: true
        },
        {
          name: '✅ Status',
          value: product.status === 'available' ? '**AVAILABLE**' : product.status.toUpperCase(),
          inline: true
        },
        {
          name: '💰 Action',
          value: '👇 Click the buttons below to buy or check availability!',
          inline: false
        }
      ])
      .setColor(statusColors[product.status] || 0x3498db)
      .setTimestamp()
      .setFooter({ text: `ID: ${product.id} • FortMart Store` });

    // Create action row with buttons using builders
    const buyNowButton = new ButtonBuilder()
      .setCustomId(`buyNow_${product.id}`)
      .setLabel('Buy Now')
      .setEmoji('🛒')
      .setStyle(ButtonStyle.Success);

    const checkAvailButton = new ButtonBuilder()
      .setCustomId(`checkAvailability_${product.id}`)
      .setLabel('Check Availability')
      .setEmoji('🔍')
      .setStyle(ButtonStyle.Primary);

    const row = new ActionRowBuilder().addComponents(buyNowButton, checkAvailButton);

    // Send embed with buttons to channel
    await channel.send({ 
      embeds: [embed],
      components: [row]
    });

    // Return success message
    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Post Product - FortMart Admin</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body {
            background: linear-gradient(135deg, #1f2937 0%, #111827 100%);
        }
    </style>
</head>
<body class="text-gray-100 min-h-screen flex items-center justify-center px-4">
    <div class="bg-gray-800 rounded-lg border border-gray-700 p-8 max-w-md w-full">
        <h1 class="text-2xl font-bold mb-6 text-green-400">✅ Posted Successfully!</h1>
        
        <div class="bg-gray-700 rounded p-4 mb-6">
            <p class="text-sm text-gray-300 mb-2"><strong>Product:</strong> ${product.name}</p>
            <p class="text-sm text-gray-300"><strong>Channel:</strong> <code class="bg-gray-600 px-2 py-1 rounded">${channelId}</code></p>
        </div>

        <div class="bg-green-900 border border-green-700 rounded p-4 mb-6">
            <p class="text-sm text-green-100">✓ Embed posted to Discord channel!</p>
        </div>

        <a 
            href="/products" 
            class="block text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition"
        >
            Back to Products
        </a>
    </div>
</body>
</html>
    `);
  } catch (error) {
    console.error('Error posting product:', error);
    res.status(500).send(`❌ Error posting product: ${error.message}`);
  }
});

export default router;
