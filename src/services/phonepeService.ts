import axios from 'axios';
import crypto from 'crypto-js';
import { v4 as uuidv4 } from 'uuid';

export class PhonePeService {
    private readonly apiUrl: string;
    private readonly merchantId: string;
    private readonly saltKey: string;
    private readonly saltIndex: number;

    constructor() {
        this.apiUrl = process.env.PHONEPE_API_URL!;
        this.merchantId = process.env.PHONEPE_MERCHANT_ID!;
        this.saltKey = process.env.PHONEPE_SALT_KEY!;
        this.saltIndex = Number(process.env.PHONEPE_SALT_INDEX!);

        // ==> ADD THIS BLOCK FOR DEBUGGING <==
        console.log('--- PhonePe Service Initialized with: ---');
        console.log('Merchant ID:', this.merchantId);
        console.log('API URL:', this.apiUrl);
        // Be careful logging the salt key, remove this line after debugging
        console.log('Salt Key Loaded:', this.saltKey ? 'Yes' : 'No');
        console.log('-----------------------------------------');
    }

    private createChecksum(payload: string): string {
        const hash = crypto.SHA256(payload + this.saltKey);
        return hash.toString(crypto.enc.Hex) + '###' + this.saltIndex;
    }

    async initiatePayment(amount: number, userId: string, redirectUrl: string) {
        const merchantTransactionId = `MUID-${uuidv4()}`;
        const data = {
            merchantId: this.merchantId,
            merchantTransactionId,
            merchantUserId: userId,
            amount: amount * 100, // Amount in paise
            redirectUrl,
            redirectMode: 'POST',
            callbackUrl: redirectUrl,
            mobileNumber: '+919999999999', // Dummy mobile number
            paymentInstrument: {
                type: 'PAY_PAGE',
            },
        };

        const payload = JSON.stringify(data);
        const payloadBase64 = Buffer.from(payload).toString('base64');
        const xVerify = this.createChecksum(payloadBase64);

        const options = {
            method: 'post',
            url: `${this.apiUrl}/pg/v1/pay`,
            headers: {
                'Content-Type': 'application/json',
                'X-VERIFY': xVerify,
                accept: 'application/json',
            },
            data: {
                request: payloadBase64,
            },
        };

        return axios.request(options);
    }

    async verifyPayment(merchantTransactionId: string) {
        const xVerify = this.createChecksum(`/pg/v1/status/${this.merchantId}/${merchantTransactionId}`)

        const options = {
            method: 'get',
            url: `${this.apiUrl}/pg/v1/status/${this.merchantId}/${merchantTransactionId}`,
            headers: {
                'Content-Type': 'application/json',
                'X-VERIFY': xVerify,
                'X-MERCHANT-ID': this.merchantId,
                accept: 'application/json',
            },
        };

        return axios.request(options);
    }
}