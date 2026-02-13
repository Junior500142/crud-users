import { RowDataPacket } from 'mysql2';
import pool from '../config/database';
import { User, UserRole, UserStatus } from '../types';

export const userRepository = {
  async create(user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<number> {
    const [result] = await pool.execute<mysql.ResultSetHeader>(
      'INSERT INTO users (name, email, password, role, status) VALUES (?, ?, ?, ?, ?)',
      [user.name, user.email, user.password, user.role, user.status]
    );
    return result.insertId;
  },

  async findByEmail(email: string): Promise<User | null> {
    const [rows] = await pool.execute<RowDataPacket[]>(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    return (rows[0] as User) || null;
  },

  async findById(id: number): Promise<Omit<User, 'password'> | null> {
    const [rows] = await pool.execute<RowDataPacket[]>(
      'SELECT id, name, email, role, status, createdAt, updatedAt FROM users WHERE id = ?',
      [id]
    );
    return (rows[0] as Omit<User, 'password'>) || null;
  },

  async findAll(): Promise<Omit<User, 'password'>[]> {
    const [rows] = await pool.execute<RowDataPacket[]>(
      'SELECT id, name, email, role, status, createdAt, updatedAt FROM users ORDER BY createdAt DESC'
    );
    return rows as Omit<User, 'password'>[];
  },

  async updateStatus(id: number, status: UserStatus): Promise<boolean> {
    const [result] = await pool.execute<mysql.ResultSetHeader>(
      'UPDATE users SET status = ? WHERE id = ?',
      [status, id]
    );
    return result.affectedRows > 0;
  },

  async updateRole(id: number, role: UserRole): Promise<boolean> {
    const [result] = await pool.execute<mysql.ResultSetHeader>(
      'UPDATE users SET role = ? WHERE id = ?',
      [role, id]
    );
    return result.affectedRows > 0;
  },
};
