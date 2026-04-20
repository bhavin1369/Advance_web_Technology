import express from 'express';
import { body } from 'express-validator';
import { authController } from '../controllers/AuthController.js';

const router = express.Router();

// Validation middleware
const registerValidation = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Invalid email format'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
];

const loginValidation = [
  body('email').isEmail().withMessage('Invalid email format'),
  body('password').notEmpty().withMessage('Password is required')
];

// Routes
router.post('/register', registerValidation, (req, res) => authController.register(req, res));
router.post('/login', loginValidation, (req, res) => authController.login(req, res));

export default router;
