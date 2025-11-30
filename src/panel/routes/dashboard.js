import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { getStats } from '../../bot/tickets.js';
import { getProducts } from '../../bot/products.js';
import { renderDashboard } from '../views/dashboard.js';

const router = express.Router();

/**
 * Dashboard route - shows statistics and recent products
 */
router.get('/', requireAuth, async (req, res) => {
  try {
    const stats = await getStats();
    const products = await getProducts();

    const html = renderDashboard(
      products.length,
      stats.totalTickets,
      stats.totalSalesRequests,
      products
    );

    res.send(html);
  } catch (error) {
    console.error('Error rendering dashboard:', error);
    res.status(500).send('❌ Error loading dashboard');
  }
});

export default router;
