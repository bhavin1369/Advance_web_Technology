import express from 'express';
import { body, param } from 'express-validator';
import { transactionController } from '../controllers/TransactionController.js';
import { authMiddleware, roleMiddleware } from '../../infrastructure/middleware/authMiddleware.js';

const router = express.Router();

// Validation middleware
const issueBookValidation = [body('bookId').notEmpty().withMessage('Book ID is required')];

const renewBookValidation = [
  body('days').optional().isInt({ min: 1, max: 30 }).withMessage('Days must be between 1 and 30')
];

const transactionIdValidation = [param('transactionId').notEmpty().withMessage('Transaction ID is required')];

// Protected routes - Authenticated users
router.post('/issue', authMiddleware, issueBookValidation, (req, res) =>
  transactionController.issueBook(req, res)
);

router.get('/my-transactions', authMiddleware, (req, res) =>
  transactionController.getUserTransactions(req, res)
);

router.put('/:transactionId/renew', authMiddleware, transactionIdValidation, renewBookValidation, (req, res) =>
  transactionController.renewBook(req, res)
);

router.put('/:transactionId/return', authMiddleware, transactionIdValidation, (req, res) =>
  transactionController.returnBook(req, res)
);

// Protected routes - Librarian only
router.get('/', authMiddleware, roleMiddleware('librarian', 'admin'), (req, res) =>
  transactionController.getAllTransactions(req, res)
);

export default router;
