import { StandardCheckoutClient, Env } from 'pg-sdk-node';
import dotenv from 'dotenv';

dotenv.config();

class PhonePeClient {
    private static instance: PhonePeClient;
    public client: StandardCheckoutClient;

    private constructor() {
        const clientId = process.env.PHONEPE_CLIENT_ID!;
        const clientSecret = process.env.PHONEPE_CLIENT_SECRET!;
        const clientVersion = parseInt(process.env.PHONEPE_CLIENT_VERSION || '1', 10);
        const env = process.env.PHONEPE_ENV === 'PRODUCTION' ? Env.PRODUCTION : Env.SANDBOX;

        if (!clientId || !clientSecret) {
            throw new Error('PhonePe client ID or secret is not configured in .env file');
        }

        this.client = StandardCheckoutClient.getInstance(clientId, clientSecret, clientVersion, env);
    }

    public static getInstance(): PhonePeClient {
        if (!PhonePeClient.instance) {
            PhonePeClient.instance = new PhonePeClient();
        }
        return PhonePeClient.instance;
    }
}

// Export a singleton instance of the client
export const phonePeClient = PhonePeClient.getInstance();