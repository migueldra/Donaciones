import { PrismaClient } from '@prisma/client';
import { OrderStatus } from '../types';
import logger from '../utils/logger';
import type { CreateOrderInput } from '../types';

// Singleton pattern for Prisma Client
let prisma: PrismaClient;

if (process.env.NODE_ENV === 'production') {
  prisma = new PrismaClient();
} else {
  const globalForPrisma = global as unknown as { prisma: PrismaClient };
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = new PrismaClient();
  }
  prisma = globalForPrisma.prisma;
}

export class OrdersService {
  /**
   * Creates a new order
   */
  async createOrder(input: CreateOrderInput) {
    try {
      // Generate unique order number
      const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;

      const order = await prisma.order.create({
        data: {
          orderNumber,
          customerEmail: input.customerEmail,
          totalAmount: input.totalAmount,
          currency: input.currency || 'COP',
          status: OrderStatus.CREATED,
          items: input.items as unknown as object,
          metadata: input.metadata as unknown as object || {},
        },
      });

      logger.info({ orderId: order.id, orderNumber }, 'Order created successfully');

      return {
        id: order.id,
        orderNumber: order.orderNumber,
        status: order.status,
        totalAmount: order.totalAmount.toString(),
        currency: order.currency,
        customerEmail: order.customerEmail,
        createdAt: order.createdAt,
      };
    } catch (error) {
      logger.error({ error, input }, 'Error creating order');
      throw error;
    }
  }

  /**
   * Gets order by ID
   */
  async getOrderById(orderId: string) {
    try {
      const order = await prisma.order.findUnique({
        where: { id: orderId },
      });

      if (!order) {
        throw new Error('Order not found');
      }

      return {
        id: order.id,
        orderNumber: order.orderNumber,
        status: order.status,
        totalAmount: order.totalAmount.toString(),
        currency: order.currency,
        customerEmail: order.customerEmail,
        items: order.items,
        metadata: order.metadata,
        wompiId: order.wompiId,
        createdAt: order.createdAt,
        updatedAt: order.updatedAt,
      };
    } catch (error) {
      logger.error({ error, orderId }, 'Error fetching order');
      throw error;
    }
  }

  /**
   * Updates order status
   */
  async updateOrderStatus(orderId: string, status: OrderStatus, wompiId?: string) {
    try {
      const order = await prisma.order.update({
        where: { id: orderId },
        data: {
          status,
          ...(wompiId && { wompiId }),
        },
      });

      logger.info({ orderId, status, wompiId }, 'Order status updated');

      return order;
    } catch (error) {
      logger.error({ error, orderId, status }, 'Error updating order status');
      throw error;
    }
  }

  /**
   * Gets order by Wompi transaction ID
   */
  async getOrderByWompiId(wompiId: string) {
    try {
      const order = await prisma.order.findUnique({
        where: { wompiId },
      });

      return order;
    } catch (error) {
      logger.error({ error, wompiId }, 'Error fetching order by Wompi ID');
      throw error;
    }
  }
}

export default new OrdersService();
