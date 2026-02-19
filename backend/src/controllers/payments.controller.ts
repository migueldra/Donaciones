import { FastifyRequest, FastifyReply } from 'fastify';
import { z } from 'zod';
import paymentsService from '../services/payments.service';
import wompiService from '../services/wompi.service';
import epaycoService from '../services/epayco.service';
import logger from '../utils/logger';

const createCheckoutSchema = z.object({
  orderId: z.string().uuid(),
});

const createEpaycoSessionSchema = z.object({
  amount: z.number().min(1),
  currency: z.string().default('COP'),
  name: z.string().min(1),
  description: z.string().optional(),
  customerEmail: z.string().email().optional(),
  customerName: z.string().optional(),
  customerDocument: z.string().optional(),
  customerPhone: z.string().optional(),
  invoiceId: z.string().optional(),
});

export class PaymentsController {
  async createCheckout(request: FastifyRequest, reply: FastifyReply) {
    try {
      const body = createCheckoutSchema.parse(request.body);

      const checkout = await paymentsService.createCheckout(body.orderId);

      return reply.status(200).send({
        success: true,
        data: checkout,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({
          error: 'VALIDATION_ERROR',
          message: 'Invalid input data',
          details: error.errors,
        });
      }

      if (error instanceof Error) {
        return reply.status(400).send({
          error: 'BAD_REQUEST',
          message: error.message,
        });
      }

      logger.error({ error }, 'Error in createCheckout controller');
      return reply.status(500).send({
        error: 'INTERNAL_ERROR',
        message: 'Failed to create checkout',
      });
    }
  }

  async handleWebhook(request: FastifyRequest, reply: FastifyReply) {
    try {
      // Get signature from headers
      const signature = request.headers['x-wompi-signature'] as string;

      if (!signature) {
        return reply.status(401).send({
          error: 'UNAUTHORIZED',
          message: 'Missing webhook signature',
        });
      }

      // Get raw body for signature validation
      const rawBody = JSON.stringify(request.body);

      // Validate signature
      const isValid = wompiService.validateWebhookSignature(rawBody, signature);

      if (!isValid) {
        logger.warn({ signature }, 'Invalid webhook signature');
        return reply.status(401).send({
          error: 'UNAUTHORIZED',
          message: 'Invalid webhook signature',
        });
      }

      // Validate payload structure
      if (!wompiService.validateWebhookPayload(request.body)) {
        return reply.status(400).send({
          error: 'BAD_REQUEST',
          message: 'Invalid webhook payload structure',
        });
      }

      const payload = request.body as Parameters<typeof paymentsService.processWebhook>[0];

      // Process webhook
      const result = await paymentsService.processWebhook(payload, signature);

      return reply.status(200).send({
        success: true,
        processed: result.processed,
        ...(result.processed && {
          orderId: result.orderId,
          status: result.status,
        }),
      });
    } catch (error) {
      logger.error({ error }, 'Error in handleWebhook controller');

      // Return 200 to prevent Wompi from retrying
      return reply.status(200).send({
        success: false,
        error: 'PROCESSING_ERROR',
        message: error instanceof Error ? error.message : 'Failed to process webhook',
      });
    }
  }

  async createEpaycoSession(request: FastifyRequest, reply: FastifyReply) {
    try {
      const body = createEpaycoSessionSchema.parse(request.body);

      const session = await epaycoService.createSession({
        amount: body.amount,
        currency: body.currency,
        name: body.name,
        description: body.description,
        customerEmail: body.customerEmail,
        customerName: body.customerName,
        customerDocument: body.customerDocument,
        customerPhone: body.customerPhone,
        invoiceId: body.invoiceId,
      });

      return reply.status(200).send({
        success: true,
        data: session,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({
          error: 'VALIDATION_ERROR',
          message: 'Invalid input data',
          details: error.errors,
        });
      }

      if (error instanceof Error) {
        return reply.status(400).send({
          error: 'BAD_REQUEST',
          message: error.message,
        });
      }

      logger.error({ error }, 'Error in createEpaycoSession controller');
      return reply.status(500).send({
        error: 'INTERNAL_ERROR',
        message: 'Failed to create ePayco session',
      });
    }
  }

  async handleEpaycoWebhook(request: FastifyRequest, reply: FastifyReply) {
    try {
      // Get signature from headers (if available)
      const signature = (request.headers['x-epayco-signature'] || 
                        request.headers['signature']) as string;

      // Validate signature if provided
      if (signature) {
        const isValid = epaycoService.validateWebhookSignature(request.body, signature);
        if (!isValid) {
          logger.warn({ signature }, 'Invalid ePayco webhook signature');
          return reply.status(401).send({
            error: 'UNAUTHORIZED',
            message: 'Invalid webhook signature',
          });
        }
      }

      // Process webhook
      logger.info({ body: request.body }, 'ePayco webhook received');

      // TODO: Implement webhook processing logic
      // For now, just acknowledge receipt
      return reply.status(200).send({
        success: true,
        message: 'Webhook received',
      });
    } catch (error) {
      logger.error({ error }, 'Error in handleEpaycoWebhook controller');

      // Return 200 to prevent ePayco from retrying
      return reply.status(200).send({
        success: false,
        error: 'PROCESSING_ERROR',
        message: error instanceof Error ? error.message : 'Failed to process webhook',
      });
    }
  }
}

export default new PaymentsController();
