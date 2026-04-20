import { validationResult } from 'express-validator';
import {
  getUserUseCase,
  updateUserUseCase,
  deleteUserUseCase,
  getAllUsersUseCase,
  updateUserRoleUseCase
} from '../../application/use-cases/users/UserUseCases.js';
import logger from '../../infrastructure/logger.js';

export class UserController {
  getProfile(req, res) {
    try {
      const userId = req.user.userId;
      const user = getUserUseCase.execute(userId);

      res.status(200).json({
        message: 'Profile retrieved successfully',
        user
      });
    } catch (error) {
      logger.error('Get profile controller error', { error: error.message });
      res.status(404).json({ error: error.message });
    }
  }

  async updateProfile(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        logger.warn('Update profile validation errors', { errors: errors.array() });
        return res.status(400).json({ errors: errors.array() });
      }

      const userId = req.user.userId;
      const updates = req.body;
      const user = await updateUserUseCase.execute(userId, updates);

      res.status(200).json({
        message: 'Profile updated successfully',
        user
      });
    } catch (error) {
      logger.error('Update profile controller error', { error: error.message });
      res.status(404).json({ error: error.message });
    }
  }

  getAll(req, res) {
    try {
      const users = getAllUsersUseCase.execute();

      res.status(200).json({
        message: 'Users retrieved successfully',
        count: users.length,
        users
      });
    } catch (error) {
      logger.error('Get all users controller error', { error: error.message });
      res.status(500).json({ error: error.message });
    }
  }

  deleteUser(req, res) {
    try {
      const { userId } = req.params;
      deleteUserUseCase.execute(userId);

      res.status(200).json({
        message: 'User deleted successfully'
      });
    } catch (error) {
      logger.error('Delete user controller error', { error: error.message });
      res.status(404).json({ error: error.message });
    }
  }

  updateRole(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        logger.warn('Update role validation errors', { errors: errors.array() });
        return res.status(400).json({ errors: errors.array() });
      }

      const { userId } = req.params;
      const { role } = req.body;
      const user = updateUserRoleUseCase.execute(userId, role);

      res.status(200).json({
        message: 'User role updated successfully',
        user
      });
    } catch (error) {
      logger.error('Update role controller error', { error: error.message });
      res.status(404).json({ error: error.message });
    }
  }
}

export const userController = new UserController();
