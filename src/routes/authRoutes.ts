import { Application, Router } from 'express';
import { register, login } from '../controllers/authController';

export function setAuthRoutes(app: Application) {
    const router = Router();
    router.post('/register', register);
    router.post('/login', login);
    app.use('/api/auth', router);
}