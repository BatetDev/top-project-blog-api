import passport from './passport.js';

// Middleware to protect routes that require author authentication
export const requireAuth = passport.authenticate('jwt', { session: false });
