export interface PaymentRequest {
    amount: number;
    currency: string;
    paymentMethod: string;
    transactionId: string;
    customerId: string;
}

export interface PaymentResponse {
    success: boolean;
    message: string;
    transactionId?: string;
    errorCode?: string;
}