import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { phonePeClient } from '../services/phonepeSDKClient';
import { StandardCheckoutPayRequest } from 'pg-sdk-node';
import { PaymentRequest } from '../types';

export class PaymentController {
    async initiatePayment(req: Request, res: Response): Promise<void> {
        try {
            const { amount } = req.body as PaymentRequest;
            const merchantOrderId = `MUID-${uuidv4()}`;
            
            // This is the URL where the user will be redirected after payment
            const redirectUrl = `${process.env.APP_BASE_URL}/payment-status.html?orderId=${merchantOrderId}`;

            const request = StandardCheckoutPayRequest.builder()
                .merchantOrderId(merchantOrderId)
                .amount(amount * 100) // Amount in paise
                .redirectUrl(redirectUrl)
                .build();

            const response = await phonePeClient.client.pay(request);
            
            // Send the checkout URL to the frontend
            res.json({
                success: true,
                checkoutUrl: response.redirectUrl,
            });
        } catch (error: any) {
            console.error('Payment initiation failed:', error);
            res.status(500).send({ error: 'Failed to initiate payment.', details: error.message });
        }
    }

    async checkStatus(req: Request, res: Response): Promise<void> {
        try {
            const { orderId } = req.params;
            if (!orderId) {
                res.status(400).send({ error: 'Order ID is required.' });
                return;
            }
            const response = await phonePeClient.client.getOrderStatus(orderId);
            res.json({ success: true, data: response });
        } catch (error: any) {
            console.error('Payment status check failed:', error);
            res.status(500).send({ error: 'Failed to check payment status.', details: error.message });
        }
    }

    async handleCallback(req: Request, res: Response): Promise<void> {
        try {
            console.log('--- PhonePe Webhook Received ---');
            console.log(JSON.stringify(req.body, null, 2));
            
            // IMPORTANT: In a real application, you MUST validate the x-verify header
            // to ensure the request is genuinely from PhonePe.
            // The logic is similar to the old checksum method.

            const { merchantOrderId, state } = req.body.payload;
            console.log(`Order ${merchantOrderId} final status is ${state}`);
            
            // Here, you would update your database with the final payment status.
            
            res.sendStatus(200);
        } catch (error) {
            console.error('Webhook handling error:', error);
            res.sendStatus(500);
        }
    }
}