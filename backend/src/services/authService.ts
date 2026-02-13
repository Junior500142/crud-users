import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { userRepository } from '../repositories/userRepository';
import { AppError } from '../utils/AppError';
import { User, JwtPayload } from '../types';

export const authService = {
  async register(userData: Pick<User, 'name' | 'email' | 'password'>): Promise<Omit<User, 'password'>> {
    const existingUser = await userRepository.findByEmail(userData.email);
    if (existingUser) {
      throw new AppError('Email already in use', 409);
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const newUser: Omit<User, 'id' | 'createdAt' | 'updatedAt'> = {
      ...userData,
      password: hashedPassword,
      role: 'USER',
      status: 'PENDING',
    };

    const userId = await userRepository.create(newUser);
    const createdUser = await userRepository.findById(userId);

    if (!createdUser) {
      throw new AppError('Failed to create user', 500);
    }

    return createdUser;
  },

  async login(credentials: Pick<User, 'email' | 'password'>): Promise<{ token: string; user: Omit<User, 'password'> }> {
    const user = await userRepository.findByEmail(credentials.email);
    if (!user || !user.password) {
      throw new AppError('Invalid credentials', 401);
    }

    const isPasswordValid = await bcrypt.compare(credentials.password, user.password);
    if (!isPasswordValid) {
      throw new AppError('Invalid credentials', 401);
    }

    if (user.status !== 'ACTIVE') {
      throw new AppError(`User account is ${user.status}. Access denied.`, 403);
    }

    const payload: JwtPayload = {
      id: user.id,
      role: user.role,
      status: user.status,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET as string, {
      expiresIn: '1d',
    });

    const { password, ...userWithoutPassword } = user;

    return { token, user: userWithoutPassword };
  },
};
