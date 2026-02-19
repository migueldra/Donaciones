import { FastifyInstance } from 'fastify';
import paymentsController from '../controllers/payments.controller';

export async function paymentsRoutes(fastify: FastifyInstance) {
  // Create checkout (Wompi)
  fastify.post('/payments/checkout', async (request, reply) => {
    return paymentsController.createCheckout(request, reply);
  });

  // Create ePayco Smart Checkout session
  fastify.post('/payments/epayco/session', async (request, reply) => {
    return paymentsController.createEpaycoSession(request, reply);
  });

  // Webhook endpoint (Wompi)
  fastify.post('/payments/webhook', async (request, reply) => {
    return paymentsController.handleWebhook(request, reply);
  });

  // Webhook endpoint (ePayco)
  fastify.post('/payments/epayco/webhook', async (request, reply) => {
    return paymentsController.handleEpaycoWebhook(request, reply);
  });
}
