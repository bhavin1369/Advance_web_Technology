import express from 'express';
import {
  register,
  login,
  getMe,
  updateProfile,
  changePassword,
  logout,
} from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import {
  validateUserSignup,
  validateUserLogin,
  handleValidationErrors,
} from '../middleware/validation.js';

const router = express.Router();

// Public routes
router.post('/register', validateUserSignup, handleValidationErrors, register);
router.post('/login', validateUserLogin, handleValidationErrors, login);

// Protected routes
router.get('/me', protect, getMe);
router.put('/update-profile', protect, updateProfile);
router.put('/change-password', protect, changePassword);
router.post('/logout', protect, logout);

export default router;
