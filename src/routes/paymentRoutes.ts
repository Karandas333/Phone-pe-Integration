import { Application, Router, Request, Response } from 'express';
import { PaymentController } from '../controllers/paymentController';

export function setPaymentRoutes(app: Application) {
    const router = Router();
    const paymentController = new PaymentController();

    router.post('/initiate', (req: Request, res: Response) => paymentController.initiatePayment(req, res));
    router.get('/status/:orderId', (req: Request, res: Response) => paymentController.checkStatus(req, res));
    router.post('/callback', (req: Request, res: Response) => paymentController.handleCallback(req, res));

    app.use('/payment', router);
}