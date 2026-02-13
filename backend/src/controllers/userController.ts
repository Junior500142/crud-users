import { Request, Response } from 'express';
import { userService } from '../services/userService';
import { UserRole, UserStatus } from '../types';

export const userController = {
  async getAll(req: Request, res: Response) {
    const users = await userService.getAllUsers();
    res.status(200).json(users);
  },

  async getById(req: Request, res: Response) {
    const id = parseInt(req.params.id, 10);
    const user = await userService.getUserById(id);
    res.status(200).json(user);
  },

  async updateStatus(req: Request, res: Response) {
    const id = parseInt(req.params.id, 10);
    const { status } = req.body as { status: UserStatus };
    const performedBy = req.user!.id;
    const updatedUser = await userService.updateUserStatus(id, status, performedBy);
    res.status(200).json(updatedUser);
  },

  async updateRole(req: Request, res: Response) {
    const id = parseInt(req.params.id, 10);
    const { role } = req.body as { role: UserRole };
    const performedBy = req.user!.id;
    const updatedUser = await userService.updateUserRole(id, role, performedBy);
    res.status(200).json(updatedUser);
  },
};
