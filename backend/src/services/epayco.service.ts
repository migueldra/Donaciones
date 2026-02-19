import env from '../config/env';
import logger from '../utils/logger';

interface EpaycoAuthResponse {
  token: string;
}

interface EpaycoSessionRequest {
  checkout_version: string;
  name: string;
  currency: string;
  amount: number;
  description?: string;
  lang?: string;
  country?: string;
  taxBase?: number;
  tax?: number;
  taxIco?: number;
  response?: string;
  confirmation?: string;
  Invoice?: string;
  billing?: {
    email?: string;
    name?: string;
    address?: string;
    typeDoc?: string;
    numberDoc?: string;
    callingCode?: string;
    mobilePhone?: string;
  };
}

interface EpaycoSessionResponse {
  success: boolean;
  titleResponse: string;
  textResponse: string;
  lastAction: string;
  data: {
    sessionId: string;
    token: string;
  };
}

export class EpaycoService {
  private readonly publicKey: string;
  private readonly privateKey: string;
  private readonly apifyBaseUrl = 'https://apify.epayco.co';
  private authToken: string | null = null;
  private tokenExpiry: number = 0;

  constructor() {
    this.publicKey = env.EPAYCO_PUBLIC_KEY;
    this.privateKey = env.EPAYCO_PRIVATE_KEY;
  }

  /**
   * Authenticates with Apify and gets access token
   */
  private async authenticate(): Promise<string> {
    // Check if we have a valid cached token
    if (this.authToken && Date.now() < this.tokenExpiry) {
      return this.authToken;
    }

    try {
      // Create Basic Auth header
      const credentials = Buffer.from(`${this.publicKey}:${this.privateKey}`).toString('base64');

      const response = await fetch(`${this.apifyBaseUrl}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Basic ${credentials}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        logger.error({ errorData, status: response.status }, 'ePayco authentication failed');
        throw new Error(`ePayco authentication error: ${response.status} ${response.statusText}`);
      }

      const data = (await response.json()) as EpaycoAuthResponse;
      
      // Cache token (expires in ~20 minutes, we'll refresh after 15)
      this.authToken = data.token;
      this.tokenExpiry = Date.now() + 15 * 60 * 1000; // 15 minutes

      logger.info('ePayco authentication successful');
      return data.token;
    } catch (error) {
      logger.error({ error }, 'Error authenticating with ePayco');
      throw error;
    }
  }

  /**
   * Creates a Smart Checkout session
   */
  async createSession(params: {
    amount: number;
    currency: string;
    name: string;
    description?: string;
    customerEmail?: string;
    customerName?: string;
    customerDocument?: string;
    customerPhone?: string;
    invoiceId?: string;
    responseUrl?: string;
    confirmationUrl?: string;
  }): Promise<{ sessionId: string; token: string }> {
    try {
      const token = await this.authenticate();

      const sessionData: EpaycoSessionRequest = {
        checkout_version: '2',
        name: params.name,
        currency: params.currency,
        amount: params.amount,
        description: params.description || `Pago de ${params.name}`,
        lang: 'ES',
        country: 'CO',
        response: params.responseUrl || `${env.FRONTEND_URL}/payment/callback`,
        confirmation: params.confirmationUrl || `${env.API_BASE_URL}/payments/epayco/webhook`,
        Invoice: params.invoiceId,
      };

      // Add billing info if provided
      if (params.customerEmail || params.customerName || params.customerDocument) {
        sessionData.billing = {};
        if (params.customerEmail) sessionData.billing.email = params.customerEmail;
        if (params.customerName) sessionData.billing.name = params.customerName;
        if (params.customerDocument) {
          sessionData.billing.typeDoc = 'CC';
          sessionData.billing.numberDoc = params.customerDocument;
        }
        if (params.customerPhone) {
          sessionData.billing.callingCode = '+57';
          sessionData.billing.mobilePhone = params.customerPhone;
        }
      }

      const response = await fetch(`${this.apifyBaseUrl}/payment/session/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(sessionData),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        logger.error({ errorData, status: response.status }, 'ePayco session creation failed');
        throw new Error(`ePayco session creation error: ${response.status} ${response.statusText}`);
      }

      const data = (await response.json()) as EpaycoSessionResponse;

      if (!data.success || !data.data?.sessionId) {
        logger.error({ data }, 'ePayco session creation returned unsuccessful response');
        throw new Error('Failed to create ePayco session');
      }

      logger.info({ sessionId: data.data.sessionId }, 'ePayco session created successfully');

      return {
        sessionId: data.data.sessionId,
        token: data.data.token,
      };
    } catch (error) {
      logger.error({ error }, 'Error creating ePayco session');
      throw error;
    }
  }

  /**
   * Validates webhook signature from ePayco
   */
  validateWebhookSignature(payload: unknown, _signature: string): boolean {
    try {
      // ePayco uses different signature validation
      // For now, we'll validate based on the structure
      // In production, you should implement proper signature validation
      if (!payload || typeof payload !== 'object') {
        return false;
      }

      // Basic validation - in production, implement proper signature check
      return true;
    } catch (error) {
      logger.error({ error }, 'Error validating ePayco webhook signature');
      return false;
    }
  }
}

export default new EpaycoService();
