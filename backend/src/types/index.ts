export type UserRole =  'ADMIN' | 'MANAGER' | 'USER';
export type UserStatus = 'PENDING' | 'ACTIVE' | 'INACTIVE';

export interface User {
    id: number;
    name: string;
    email: string;
    password?: string // Password should not be send to the client
    role: UserRole;
    status: UserStatus;
    createdAt: Date;
    updatedAt: Date;
}

export interface JwtPayload {
    id: number;
    role: UserRole;
    status: UserStatus;
}

