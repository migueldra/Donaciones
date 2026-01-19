export enum OrderStatus {
  CREATED = 'CREATED',
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  DECLINED = 'DECLINED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED',
}

export interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

export interface CreateOrderInput {
  items: OrderItem[];
  totalAmount: number;
  currency: string;
  customerEmail: string;
  metadata?: Record<string, unknown>;
}

export interface CreateCheckoutInput {
  orderId: string;
}

export interface WompiCheckoutResponse {
  redirectUrl: string;
  transactionId: string;
}

export interface WompiWebhookPayload {
  event: string;
  data: {
    transaction: {
      id: string;
      status: string;
      amount_in_cents: number;
      currency: string;
      reference: string;
      [key: string]: unknown;
    };
    [key: string]: unknown;
  };
  timestamp: number;
  signature?: string;
}
