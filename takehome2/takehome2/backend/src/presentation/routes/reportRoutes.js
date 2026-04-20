import express from 'express';
import { param, query } from 'express-validator';
import { reportController } from '../controllers/ReportController.js';
import { authMiddleware, roleMiddleware } from '../../infrastructure/middleware/authMiddleware.js';

const router = express.Router();

// Validation middleware
const userIdValidation = [param('userId').notEmpty().withMessage('User ID is required')];
const limitValidation = [query('limit').optional().isInt({ min: 1, max: 100 })];

// Protected routes - Librarian only
router.get('/overdue-books', authMiddleware, roleMiddleware('librarian', 'admin'), (req, res) =>
  reportController.getOverdueBooks(req, res)
);

router.get('/popular-books', authMiddleware, roleMiddleware('librarian', 'admin'), limitValidation, (req, res) =>
  reportController.getPopularBooks(req, res)
);

router.get('/user-history/:userId', authMiddleware, roleMiddleware('librarian', 'admin'), userIdValidation, (req, res) =>
  reportController.getUserHistory(req, res)
);

router.get('/inventory-summary', authMiddleware, roleMiddleware('librarian', 'admin'), (req, res) =>
  reportController.getInventorySummary(req, res)
);

export default router;
