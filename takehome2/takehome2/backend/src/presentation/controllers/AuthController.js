import { validationResult } from 'express-validator';
import { registerUseCase } from '../../application/use-cases/auth/RegisterUseCase.js';
import { loginUseCase } from '../../application/use-cases/auth/LoginUseCase.js';
import logger from '../../infrastructure/logger.js';

export class AuthController {
  async register(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        logger.warn('Register validation errors', { errors: errors.array() });
        return res.status(400).json({ errors: errors.array() });
      }

      const { name, email, password } = req.body;
      const user = await registerUseCase.execute(name, email, password, 'member');

      res.status(201).json({
        message: 'User registered successfully',
        user
      });
    } catch (error) {
      logger.error('Register controller error', { error: error.message });
      res.status(400).json({ error: error.message });
    }
  }

  async login(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        logger.warn('Login validation errors', { errors: errors.array() });
        return res.status(400).json({ errors: errors.array() });
      }

      const { email, password } = req.body;
      const result = await loginUseCase.execute(email, password);

      res.status(200).json({
        message: 'Login successful',
        ...result
      });
    } catch (error) {
      logger.error('Login controller error', { error: error.message });
      res.status(400).json({ error: error.message });
    }
  }
}

export const authController = new AuthController();
