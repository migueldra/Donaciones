import { FastifyRequest, FastifyReply } from 'fastify';
import { z } from 'zod';
import ordersService from '../services/orders.service';
import logger from '../utils/logger';

const createOrderSchema = z.object({
  items: z.array(
    z.object({
      name: z.string().min(1),
      quantity: z.number().int().positive(),
      price: z.number().positive(),
    })
  ).min(1),
  totalAmount: z.number().positive(),
  currency: z.string().default('COP'),
  customerEmail: z.string().email(),
  metadata: z.record(z.unknown()).optional(),
});

export class OrdersController {
  async createOrder(request: FastifyRequest, reply: FastifyReply) {
    try {
      const body = createOrderSchema.parse(request.body);

      // Validate that totalAmount matches items sum
      const calculatedTotal = body.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      if (Math.abs(calculatedTotal - body.totalAmount) > 0.01) {
        return reply.status(400).send({
          error: 'VALIDATION_ERROR',
          message: 'Total amount does not match sum of items',
          calculatedTotal,
          providedTotal: body.totalAmount,
        });
      }

      const order = await ordersService.createOrder(body);

      return reply.status(201).send({
        success: true,
        data: order,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({
          error: 'VALIDATION_ERROR',
          message: 'Invalid input data',
          details: error.errors,
        });
      }

      logger.error({ error }, 'Error in createOrder controller');
      return reply.status(500).send({
        error: 'INTERNAL_ERROR',
        message: 'Failed to create order',
      });
    }
  }

  async getOrder(request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) {
    try {
      const { id } = request.params;

      const order = await ordersService.getOrderById(id);

      return reply.status(200).send({
        success: true,
        data: order,
      });
    } catch (error) {
      if (error instanceof Error && error.message === 'Order not found') {
        return reply.status(404).send({
          error: 'NOT_FOUND',
          message: 'Order not found',
        });
      }

      logger.error({ error }, 'Error in getOrder controller');
      return reply.status(500).send({
        error: 'INTERNAL_ERROR',
        message: 'Failed to fetch order',
      });
    }
  }
}

export default new OrdersController();
