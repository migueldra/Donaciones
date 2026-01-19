import { FastifyInstance } from 'fastify';
import ordersController from '../controllers/orders.controller';

export async function ordersRoutes(fastify: FastifyInstance) {
  // Create order
  fastify.post('/orders', async (request, reply) => {
    return ordersController.createOrder(request, reply);
  });

  // Get order by ID
  fastify.get('/orders/:id', async (request, reply) => {
    return ordersController.getOrder(request as any, reply);
  });
}
