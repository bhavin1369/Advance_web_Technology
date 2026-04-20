import express from 'express';
import { body, param } from 'express-validator';
import { userController } from '../controllers/UserController.js';
import { authMiddleware, roleMiddleware } from '../../infrastructure/middleware/authMiddleware.js';

const router = express.Router();

// Validation middleware
const updateProfileValidation = [
  body('name').optional().notEmpty().withMessage('Name cannot be empty'),
  body('password')
    .optional()
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters')
];

const updateRoleValidation = [
  body('role')
    .isIn(['admin', 'librarian', 'member'])
    .withMessage('Invalid role')
];

const userIdValidation = [param('userId').notEmpty().withMessage('User ID is required')];

// Public routes
router.get('/profile', authMiddleware, (req, res) => userController.getProfile(req, res));
router.put('/profile', authMiddleware, updateProfileValidation, (req, res) =>
  userController.updateProfile(req, res)
);

// Protected routes - Librarian only
router.get('/', authMiddleware, roleMiddleware('librarian', 'admin'), (req, res) =>
  userController.getAll(req, res)
);

router.delete('/:userId', authMiddleware, roleMiddleware('librarian', 'admin'), userIdValidation, (req, res) =>
  userController.deleteUser(req, res)
);

router.put(
  '/:userId/role',
  authMiddleware,
  roleMiddleware('admin'),
  userIdValidation,
  updateRoleValidation,
  (req, res) => userController.updateRole(req, res)
);

export default router;
