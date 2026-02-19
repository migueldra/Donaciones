import env from '../config/env';
import logger from '../utils/logger';
import crypto from 'crypto';
import type { WompiCheckoutResponse, WompiWebhookPayload } from '../types';

interface WompiCheckoutRequest {
  amount_in_cents: number;
  currency: string;
  customer_email: string;
  reference: string;
  redirect_url: string;
  payment_method?: {
    type: string;
    installments?: number;
  };
}

export class WompiService {
  private readonly baseUrl?: string;
  private readonly publicKey?: string;
  private readonly privateKey?: string;
  private readonly webhookSecret?: string;

  constructor() {
    this.baseUrl = env.WOMPI_BASE_URL;
    this.publicKey = env.WOMPI_PUBLIC_KEY;
    this.privateKey = env.WOMPI_PRIVATE_KEY;
    // Wompi integrity secret is not required by current implementation
    this.webhookSecret = env.WOMPI_WEBHOOK_SECRET;
  }

  /**
   * Creates a checkout session in Wompi
   */
  async createCheckout(
    amountInCents: number,
    currency: string,
    customerEmail: string,
    orderReference: string,
    redirectUrl: string
  ): Promise<WompiCheckoutResponse> {
    try {
      const checkoutData: WompiCheckoutRequest = {
        amount_in_cents: amountInCents,
        currency,
        customer_email: customerEmail,
        reference: orderReference,
        redirect_url: redirectUrl,
      };

      const response = await fetch(`${this.baseUrl}/transactions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.privateKey}`,
        },
        body: JSON.stringify(checkoutData),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        logger.error({ errorData, status: response.status }, 'Wompi checkout creation failed');
        throw new Error(`Wompi API error: ${response.status} ${response.statusText}`);
      }

      const data: any = await response.json();

      logger.info({ transactionId: data.data?.id }, 'Wompi checkout created successfully');

      return {
        redirectUrl: data.data?.checkout_url || `${this.baseUrl}/checkout/${data.data?.id}`,
        transactionId: data.data?.id,
      };
    } catch (error) {
      logger.error({ error }, 'Error creating Wompi checkout');
      throw error;
    }
  }

  /**
   * Validates webhook signature using HMAC
   */
  validateWebhookSignature(payload: string, signature: string): boolean {
    try {
      if (!this.webhookSecret) return false;
      const hmac = crypto.createHmac('sha256', this.webhookSecret);
      hmac.update(payload);
      const calculatedSignature = hmac.digest('hex');

      return crypto.timingSafeEqual(
        Buffer.from(signature),
        Buffer.from(calculatedSignature)
      );
    } catch (error) {
      logger.error({ error }, 'Error validating webhook signature');
      return false;
    }
  }

  /**
   * Validates webhook payload structure
   */
  validateWebhookPayload(payload: unknown): payload is WompiWebhookPayload {
    if (!payload || typeof payload !== 'object') {
      return false;
    }

    const p = payload as Record<string, unknown>;

    return (
      typeof p.event === 'string' &&
      p.data !== null &&
      typeof p.data === 'object' &&
      (p.data as Record<string, unknown>).transaction !== null &&
      typeof (p.data as Record<string, unknown>).transaction === 'object'
    );
  }

  /**
   * Gets transaction status from Wompi
   */
  async getTransactionStatus(transactionId: string): Promise<{
    status: string;
    amount_in_cents: number;
    currency: string;
  }> {
    try {
      const response = await fetch(`${this.baseUrl}/transactions/${transactionId}`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${this.publicKey}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Wompi API error: ${response.status}`);
      }

      const data: any = await response.json();
      return {
        status: data.data?.status || 'UNKNOWN',
        amount_in_cents: data.data?.amount_in_cents || 0,
        currency: data.data?.currency || 'COP',
      };
    } catch (error) {
      logger.error({ error, transactionId }, 'Error fetching transaction status');
      throw error;
    }
  }
}

export default new WompiService();
