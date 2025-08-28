import { Request, Response } from 'express';
import { getAllUsers } from '../services/userService';

export const getDashboardStats = (req: Request, res: Response) => {
    // In a real app, you'd fetch this from a database
    const users = getAllUsers();
    const stats = {
        totalUsers: users.length,
        totalOrders: 152, // Mock data
        totalRevenue: 45600, // Mock data
        recentUsers: users.slice(-5)
    };
    res.json(stats);
};