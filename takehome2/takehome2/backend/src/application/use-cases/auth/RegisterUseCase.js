import bcrypt from 'bcryptjs';
import { User } from '../../../domain/entities/User.js';
import { db } from '../../../infrastructure/database/inMemoryDb.js';
import logger from '../../../infrastructure/logger.js';

export class RegisterUseCase {
  async execute(name, email, password, role = 'member') {
    try {
      // Validate input
      if (!name || !email || !password) {
        throw new Error('Name, email, and password are required');
      }

      // Check if user already exists
      const existingUser = db.findUserByEmail(email);
      if (existingUser) {
        logger.warn('Registration attempt with existing email', { email });
        throw new Error('Email already registered');
      }

      // Hash password
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(password, salt);

      // Create user
      const user = new User(null, name, email, passwordHash, role);
      const savedUser = db.createUser(user);

      logger.info('User registered successfully', {
        userId: savedUser.id,
        email: savedUser.email,
        role: savedUser.role
      });

      return {
        id: savedUser.id,
        name: savedUser.name,
        email: savedUser.email,
        role: savedUser.role,
        createdAt: savedUser.createdAt
      };
    } catch (error) {
      logger.error('Registration failed', { error: error.message, email });
      throw error;
    }
  }
}

export const registerUseCase = new RegisterUseCase();
