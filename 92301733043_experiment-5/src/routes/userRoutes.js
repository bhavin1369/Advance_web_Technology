import express from 'express';
import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  deactivateUser,
  searchUsers,
} from '../controllers/userController.js';
import { protect, authorize } from '../middleware/auth.js';
import { validateUserId, validatePagination, handleValidationErrors } from '../middleware/validation.js';

const router = express.Router();

// All user routes require authentication
router.use(protect);

// Search route
router.get('/search', searchUsers);

// Public user routes
router.get('/:id', validateUserId, handleValidationErrors, getUserById);

// Admin only routes
router.get('/', authorize('admin'), validatePagination, handleValidationErrors, getAllUsers);
router.put('/:id', authorize('admin'), validateUserId, handleValidationErrors, updateUser);
router.delete('/:id', authorize('admin'), validateUserId, handleValidationErrors, deleteUser);
router.put('/:id/deactivate', authorize('admin'), validateUserId, handleValidationErrors, deactivateUser);

export default router;
