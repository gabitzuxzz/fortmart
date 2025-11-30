import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { requireAuth } from '../middleware/auth.js';
import { renderCategoriesPage } from '../views/categories.js';
import fs from 'fs/promises';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const categoriesPath = path.join(__dirname, '../../..', 'data', 'categories.json');

const router = express.Router();

/**
 * Load categories
 */
const loadCategories = async () => {
  try {
    const data = await fs.readFile(categoriesPath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading categories:', error);
    return { buyNowCategories: [] };
  }
};

/**
 * Save categories
 */
const saveCategories = async (data) => {
  try {
    await fs.writeFile(categoriesPath, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('Error saving categories:', error);
    throw error;
  }
};

/**
 * Display categories page
 */
router.get('/', requireAuth, async (req, res) => {
  try {
    const categories = await loadCategories();
    const html = renderCategoriesPage(categories.buyNowCategories);
    res.send(html);
  } catch (error) {
    console.error('Error loading categories:', error);
    res.status(500).send('❌ Error loading categories');
  }
});

/**
 * Create new category
 */
router.post('/create', requireAuth, async (req, res) => {
  try {
    const { name, description, emoji } = req.body;

    if (!name || !description) {
      return res.redirect('/categories?error=Name and description are required');
    }

    const categories = await loadCategories();
    
    // Generate unique ID
    const id = `cat_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    categories.buyNowCategories.push({
      id,
      name,
      description,
      emoji: emoji || '🛒',
      color: Math.floor(Math.random() * 16777215) // Random color
    });

    await saveCategories(categories);
    res.redirect('/categories?success=Category created');
  } catch (error) {
    console.error('Error creating category:', error);
    res.redirect('/categories?error=' + encodeURIComponent(error.message));
  }
});

/**
 * Update category
 */
router.post('/update/:id', requireAuth, async (req, res) => {
  try {
    const { name, description, emoji } = req.body;
    const { id } = req.params;

    const categories = await loadCategories();
    const category = categories.buyNowCategories.find(c => c.id === id);

    if (!category) {
      return res.redirect('/categories?error=Category not found');
    }

    category.name = name || category.name;
    category.description = description || category.description;
    category.emoji = emoji || category.emoji;

    await saveCategories(categories);
    res.redirect('/categories?success=Category updated');
  } catch (error) {
    console.error('Error updating category:', error);
    res.redirect('/categories?error=' + encodeURIComponent(error.message));
  }
});

/**
 * Delete category
 */
router.post('/delete/:id', requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const categories = await loadCategories();

    categories.buyNowCategories = categories.buyNowCategories.filter(c => c.id !== id);

    await saveCategories(categories);
    res.redirect('/categories?success=Category deleted');
  } catch (error) {
    console.error('Error deleting category:', error);
    res.redirect('/categories?error=' + encodeURIComponent(error.message));
  }
});

export default router;
