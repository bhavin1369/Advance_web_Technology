import jwt from 'jsonwebtoken';
import logger from '../logger.js';

export const verifyJWT = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    logger.error('JWT verification failed', { error: error.message });
    return null;
  }
};

export const generateJWT = (userId, email, role, expiresIn = '7d') => {
  const payload = { userId, email, role };
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn });
};

export const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      logger.warn('Missing or invalid authorization header');
      return res.status(401).json({ error: 'Missing or invalid token' });
    }

    const token = authHeader.substring(7);
    const decoded = verifyJWT(token);

    if (!decoded) {
      logger.warn('Invalid JWT token');
      return res.status(401).json({ error: 'Invalid or expired token' });
    }

    req.user = decoded;
    logger.debug('JWT verified successfully', { userId: decoded.userId });
    next();
  } catch (error) {
    logger.error('Auth middleware error', { error: error.message });
    res.status(500).json({ error: 'Authentication error' });
  }
};

export const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      logger.warn('User not authenticated for role check');
      return res.status(401).json({ error: 'User not authenticated' });
    }

    if (!allowedRoles.includes(req.user.role)) {
      logger.warn('Insufficient permissions', {
        userId: req.user.userId,
        requiredRoles: allowedRoles,
        userRole: req.user.role
      });
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    next();
  };
};
