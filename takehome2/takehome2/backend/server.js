import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import logger from './src/infrastructure/logger.js';

// Import routes
import authRoutes from './src/presentation/routes/authRoutes.js';
import bookRoutes from './src/presentation/routes/bookRoutes.js';
import userRoutes from './src/presentation/routes/userRoutes.js';
import transactionRoutes from './src/presentation/routes/transactionRoutes.js';
import reportRoutes from './src/presentation/routes/reportRoutes.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet()); // Security headers
app.use(cors()); // CORS support
app.use(express.json()); // JSON parsing

// Global logging middleware
app.use((req, res, next) => {
  logger.info('Incoming request', {
    method: req.method,
    path: req.path,
    ip: req.ip
  });
  next();
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date() });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/users', userRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/reports', reportRoutes);

// 404 handler
app.use((req, res) => {
  logger.warn('404 - Route not found', { method: req.method, path: req.path });
  res.status(404).json({ error: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  logger.error('Unhandled error', {
    error: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method
  });
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  logger.info(`Server started successfully`, {
    port: PORT,
    environment: process.env.NODE_ENV || 'development'
  });
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║  Library Management System - Backend API                  ║
║  Server running at: http://localhost:${PORT}               ║
║  Environment: ${process.env.NODE_ENV || 'development'}                         ║
╚═══════════════════════════════════════════════════════════╝
  `);
});

export default app;
