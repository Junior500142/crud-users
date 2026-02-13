import { userRepository } from '../repositories/userRepository';
import { auditRepository } from '../repositories/auditRepository';
import { AppError } from '../utils/AppError';
import { User, UserRole, UserStatus } from '../types';

export const userService = {
  async getAllUsers(): Promise<Omit<User, 'password'>[]> {
    return userRepository.findAll();
  },

  async getUserById(id: number): Promise<Omit<User, 'password'>> {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new AppError('User not found', 404);
    }
    return user;
  },

  async updateUserStatus(id: number, status: UserStatus, performedBy: number): Promise<Omit<User, 'password'>> {
    const userToUpdate = await userRepository.findById(id);
    if (!userToUpdate) {
      throw new AppError('User not found', 404);
    }

    await userRepository.updateStatus(id, status);

    await auditRepository.create({
      action: 'STATUS_UPDATE',
      entity: 'USER',
      entityId: id,
      details: { from: userToUpdate.status, to: status },
      performedBy,
    });

    const updatedUser = await userRepository.findById(id);
    if (!updatedUser) {
        throw new AppError('Failed to retrieve updated user', 500);
    }
    return updatedUser;
  },

  async updateUserRole(id: number, role: UserRole, performedBy: number): Promise<Omit<User, 'password'>> {
    const userToUpdate = await userRepository.findById(id);
    if (!userToUpdate) {
      throw new AppError('User not found', 404);
    }

    await userRepository.updateRole(id, role);

    await auditRepository.create({
      action: 'ROLE_UPDATE',
      entity: 'USER',
      entityId: id,
      details: { from: userToUpdate.role, to: role },
      performedBy,
    });

    const updatedUser = await userRepository.findById(id);
    if (!updatedUser) {
        throw new AppError('Failed to retrieve updated user', 500);
    }
    return updatedUser;
  },
};
