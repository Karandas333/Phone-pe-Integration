import { Application, Router } from 'express';
import { getDashboardStats } from '../controllers/adminController';
import { protect, adminOnly } from '../middleware/authMiddleware';

export function setAdminRoutes(app: Application) {
    const router = Router();
    // This route is protected: user must be logged in AND be an admin
    router.get('/dashboard', protect, adminOnly, getDashboardStats);
    app.use('/api/admin', router);
}