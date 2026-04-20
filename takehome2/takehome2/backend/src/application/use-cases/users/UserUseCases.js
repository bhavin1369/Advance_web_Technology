import { db } from '../../../infrastructure/database/inMemoryDb.js';
import logger from '../../../infrastructure/logger.js';
import bcrypt from 'bcryptjs';

export class GetUserUseCase {
  execute(userId) {
    try {
      const user = db.findUserById(userId);
      if (!user) {
        throw new Error('User not found');
      }
      logger.debug('User profile retrieved', { userId });
      return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt
      };
    } catch (error) {
      logger.error('Failed to retrieve user', { error: error.message, userId });
      throw error;
    }
  }
}

export class UpdateUserUseCase {
  async execute(userId, updates) {
    try {
      const user = db.findUserById(userId);
      if (!user) {
        throw new Error('User not found');
      }

      const safeUpdates = {};
      if (updates.name) safeUpdates.name = updates.name;
      if (updates.password) {
        const salt = await bcrypt.genSalt(10);
        safeUpdates.passwordHash = await bcrypt.hash(updates.password, salt);
      }

      const updatedUser = db.updateUser(userId, safeUpdates);
      logger.info('User updated', { userId, updatedFields: Object.keys(safeUpdates) });

      return {
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        updatedAt: updatedUser.updatedAt
      };
    } catch (error) {
      logger.error('Failed to update user', { error: error.message, userId });
      throw error;
    }
  }
}

export class DeleteUserUseCase {
  execute(userId) {
    try {
      const user = db.findUserById(userId);
      if (!user) {
        throw new Error('User not found');
      }

      db.deleteUser(userId);
      logger.info('User deleted', { userId, email: user.email });
      return { message: 'User deleted successfully' };
    } catch (error) {
      logger.error('Failed to delete user', { error: error.message, userId });
      throw error;
    }
  }
}

export class GetAllUsersUseCase {
  execute() {
    try {
      const users = db.getAllUsers();
      const userList = users.map(u => ({
        id: u.id,
        name: u.name,
        email: u.email,
        role: u.role,
        createdAt: u.createdAt
      }));
      logger.debug('All users retrieved', { count: userList.length });
      return userList;
    } catch (error) {
      logger.error('Failed to retrieve users', { error: error.message });
      throw error;
    }
  }
}

export class UpdateUserRoleUseCase {
  execute(userId, newRole) {
    try {
      const user = db.findUserById(userId);
      if (!user) {
        throw new Error('User not found');
      }

      if (!['admin', 'librarian', 'member'].includes(newRole)) {
        throw new Error('Invalid role');
      }

      const updatedUser = db.updateUser(userId, { role: newRole });
      logger.info('User role updated', { userId, oldRole: user.role, newRole });

      return {
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role
      };
    } catch (error) {
      logger.error('Failed to update user role', { error: error.message, userId });
      throw error;
    }
  }
}

export const getUserUseCase = new GetUserUseCase();
export const updateUserUseCase = new UpdateUserUseCase();
export const deleteUserUseCase = new DeleteUserUseCase();
export const getAllUsersUseCase = new GetAllUsersUseCase();
export const updateUserRoleUseCase = new UpdateUserRoleUseCase();
