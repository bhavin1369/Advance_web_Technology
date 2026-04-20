import express from 'express';
import { body, param } from 'express-validator';
import { bookController } from '../controllers/BookController.js';
import { authMiddleware, roleMiddleware } from '../../infrastructure/middleware/authMiddleware.js';

const router = express.Router();

// Validation middleware
const createBookValidation = [
  body('title').notEmpty().withMessage('Title is required'),
  body('author').notEmpty().withMessage('Author is required'),
  body('isbn').notEmpty().withMessage('ISBN is required'),
  body('totalCopies').isInt({ min: 1 }).withMessage('Total copies must be at least 1'),
  body('category').notEmpty().withMessage('Category is required'),
  body('publishedYear').optional().isInt({ min: 1000, max: new Date().getFullYear() })
];

const updateBookValidation = [
  body('title').optional().notEmpty(),
  body('author').optional().notEmpty(),
  body('totalCopies').optional().isInt({ min: 1 }),
  body('category').optional().notEmpty(),
  body('publishedYear').optional().isInt({ min: 1000, max: new Date().getFullYear() })
];

const bookIdValidation = [param('bookId').notEmpty().withMessage('Book ID is required')];

// Routes
router.get('/', (req, res) => bookController.getAll(req, res));
router.get('/search', (req, res) => bookController.search(req, res));
router.get('/:bookId', bookIdValidation, (req, res) => bookController.get(req, res));

// Protected routes - Librarian only
router.post(
  '/',
  authMiddleware,
  roleMiddleware('librarian', 'admin'),
  createBookValidation,
  (req, res) => bookController.create(req, res)
);

router.put(
  '/:bookId',
  authMiddleware,
  roleMiddleware('librarian', 'admin'),
  bookIdValidation,
  updateBookValidation,
  (req, res) => bookController.update(req, res)
);

router.delete(
  '/:bookId',
  authMiddleware,
  roleMiddleware('librarian', 'admin'),
  bookIdValidation,
  (req, res) => bookController.delete(req, res)
);

export default router;
