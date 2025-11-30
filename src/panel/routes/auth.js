import express from 'express';
import { requireAuth, redirectIfAuthenticated, loginUser, logoutUser, setupSession } from '../middleware/auth.js';
import { renderLoginPage } from '../views/layout.js';

const router = express.Router();

/**
 * Login page
 */
router.get('/', redirectIfAuthenticated, (req, res) => {
  const html = renderLoginPage();
  res.send(html);
});

/**
 * Process login
 */
router.post('/', redirectIfAuthenticated, (req, res) => {
  loginUser(req, res);
});

/**
 * Logout
 */
router.get('/logout', (req, res) => {
  logoutUser(req, res);
});

export default router;
