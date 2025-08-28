import { User } from '../types';
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcrypt';

// In-memory store for users. Replace with a real database in production.
const users: User[] = [];

// Pre-seed an admin user for testing
(async () => {
    const adminPassword = await bcrypt.hash('admin123', 10);
    users.push({
        id: 'admin-01',
        email: 'admin@aura.com',
        passwordHash: adminPassword,
        role: 'admin'
    });
    console.log('Admin user created: admin@aura.com / admin123');
})();


export const findUserByEmail = (email: string): User | undefined => {
    return users.find(user => user.email.toLowerCase() === email.toLowerCase());
};

export const createUser = (email: string, passwordHash: string): User => {
    const newUser: User = {
        id: uuidv4(),
        email,
        passwordHash,
        role: 'customer' // Default role
    };
    users.push(newUser);
    return newUser;
};

export const getAllUsers = (): Omit<User, 'passwordHash'>[] => {
    return users.map(({ passwordHash, ...user }) => user);
};