import { FastifyRequest, FastifyReply } from 'fastify';
import { z } from 'zod';
import paymentsService from '../services/payments.service';
import wompiService from '../services/wompi.service';
import logger from '../utils/logger';

const createCheckoutSchema = z.object({
  orderId: z.string().uuid(),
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
}

export default new PaymentsController();
