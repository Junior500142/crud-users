import { Request, Response } from 'express';
import { authService } from '../services/authService';

export const authController = {
    async register(req: Request, res: Response) {
        const user = await authService.register(req.body);
        res.status(201).json({ message: 'User registered sucessfully. Awaiting admin approval.', user });
    },

    async login(req: Request, res: Response) {
        const { token, user } = await authService.login(req.body);
        res.status(200).json({ token, user});
    },
};