import express from 'express';
import bodyParser from 'body-parser';
import path from 'path';
import { fileURLToPath } from 'url';
import { setupSession, redirectIfAuthenticated } from './middleware/auth.js';
import authRoutes from './routes/auth.js';
import dashboardRoutes from './routes/dashboard.js';
import productsRoutes from './routes/products.js';
import serversRoutes from './routes/servers.js';
import settingsRoutes from './routes/settings.js';
import categoriesRoutes from './routes/categories.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Initialize Express web admin panel
 * @param {number} port - Port to listen on
 * @param {Client} client - Discord client instance
 * @returns {Express.Application}
 */
export const createPanelApp = (port, client) => {
  const app = express();

  // Store client in app.locals for access in routes
  app.locals.client = client;

  // Middleware
  app.use(bodyParser.urlencoded({ extended: true }));
  app.use(bodyParser.json());

  // Serve uploaded files
  app.use('/uploads', express.static(path.join(__dirname, '../../uploads')));

  // Setup session
  setupSession(app);

  // Routes
  app.use('/login', authRoutes);
  app.use('/dashboard', dashboardRoutes);
  app.use('/products', productsRoutes);
  app.use('/servers', serversRoutes);
  app.use('/settings', settingsRoutes);
  app.use('/categories', categoriesRoutes);

  // Root redirect
  app.get('/', (req, res) => {
    if (req.session && req.session.userId) {
      res.redirect('/dashboard');
    } else {
      res.redirect('/login');
    }
  });

  // 404 handler
  app.use((req, res) => {
    res.status(404).send('❌ Page not found');
  });

  // Start server
  app.listen(port, () => {
    console.log(`🌐 Web Admin Panel running on http://localhost:${port}`);
    console.log(`📝 Login credentials: ${process.env.PANEL_USERNAME || 'admin'} / ${process.env.PANEL_PASSWORD || 'password123'}`);
  });

  return app;
};

export default createPanelApp;
