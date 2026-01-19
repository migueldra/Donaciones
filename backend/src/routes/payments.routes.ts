import { FastifyInstance } from 'fastify';
import paymentsController from '../controllers/payments.controller';

export async function paymentsRoutes(fastify: FastifyInstance) {
  // Create checkout
  fastify.post('/payments/checkout', async (request, reply) => {
    return paymentsController.createCheckout(request, reply);
  });

  // Webhook endpoint (no auth required, uses signature validation)
  fastify.post('/payments/webhook', async (request, reply) => {
    return paymentsController.handleWebhook(request, reply);
  });
}
