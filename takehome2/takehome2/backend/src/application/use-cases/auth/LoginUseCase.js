import bcrypt from 'bcryptjs';
import { db } from '../../../infrastructure/database/inMemoryDb.js';
import { generateJWT } from '../../../infrastructure/middleware/authMiddleware.js';
import logger from '../../../infrastructure/logger.js';

export class LoginUseCase {
  async execute(email, password) {
    try {
      // Validate input
      if (!email || !password) {
        throw new Error('Email and password are required');
      }

      // Find user
      const user = db.findUserByEmail(email);
      if (!user) {
        logger.warn('Login attempt with non-existent email', { email });
        throw new Error('Invalid email or password');
      }

      // Verify password
      const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
      if (!isPasswordValid) {
        logger.warn('Login attempt with invalid password', { email });
        throw new Error('Invalid email or password');
      }

      // Generate JWT
      const token = generateJWT(user.id, user.email, user.role);

      logger.info('User logged in successfully', {
        userId: user.id,
        email: user.email,
        role: user.role
      });

      return {
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      };
    } catch (error) {
      logger.error('Login failed', { error: error.message, email });
      throw error;
    }
  }
}

export const loginUseCase = new LoginUseCase();
