export interface PaymentRequest {
    amount: number;
    userId: string;
}

export interface User {
    id: string;
    email: string;
    passwordHash: string;
    role: 'admin' | 'customer';
}