import express from 'express';
import {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  getUserPosts,
  likePost,
  addComment,
  deleteComment,
} from '../controllers/postController.js';
import { protect, authorize } from '../middleware/auth.js';
import {
  validatePostCreate,
  validatePostUpdate,
  validatePostId,
  validatePagination,
  handleValidationErrors,
} from '../middleware/validation.js';

const router = express.Router();

// Public routes
router.get('/', validatePagination, handleValidationErrors, getAllPosts);
router.get('/:id', validatePostId, handleValidationErrors, getPostById);
router.get('/user/:userId', validatePagination, handleValidationErrors, getUserPosts);

// Protected routes
router.post('/', protect, validatePostCreate, handleValidationErrors, createPost);
router.put('/:id', protect, validatePostUpdate, handleValidationErrors, updatePost);
router.delete('/:id', protect, validatePostId, handleValidationErrors, deletePost);

// Like and comment routes
router.post('/:id/like', protect, validatePostId, handleValidationErrors, likePost);
router.post('/:id/comments', protect, validatePostId, handleValidationErrors, addComment);
router.delete('/:id/comments/:commentId', protect, validatePostId, handleValidationErrors, deleteComment);

export default router;
