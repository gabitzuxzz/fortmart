import session from 'express-session';

/**
 * Authentication middleware for admin panel
 */

const sessionConfig = {
  secret: process.env.SESSION_SECRET || 'fortmart-secret-key-change-in-production',
  resave: false,
  saveUninitialized: true,
  cookie: { 
    secure: process.env.NODE_ENV === 'production',
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
  },
};

export const setupSession = (app) => {
  app.use(session(sessionConfig));
};

/**
 * Middleware to check if user is authenticated
 */
export const requireAuth = (req, res, next) => {
  if (req.session && req.session.userId) {
    return next();
  }
  res.redirect('/login');
};

/**
 * Middleware to check if user is already logged in
 * If logged in, redirect to dashboard
 */
export const redirectIfAuthenticated = (req, res, next) => {
  if (req.session && req.session.userId) {
    return res.redirect('/dashboard');
  }
  next();
};

/**
 * Login user with credentials
 */
export const loginUser = (req, res) => {
  const username = process.env.PANEL_USERNAME || 'admin';
  const password = process.env.PANEL_PASSWORD || 'password123';

  const { user, pass } = req.body;

  if (user === username && pass === password) {
    req.session.userId = 'admin_user';
    return res.redirect('/dashboard');
  }

  return res.render('login', {
    error: 'Invalid username or password',
  });
};

/**
 * Logout user
 */
export const logoutUser = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error('Error destroying session:', err);
    }
    res.redirect('/login');
  });
};
