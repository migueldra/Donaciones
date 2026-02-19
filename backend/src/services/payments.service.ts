import { PrismaClient } from '@prisma/client';
import logger from '../utils/logger';
import ordersService from './orders.service';
import wompiService from './wompi.service';
import { OrderStatus } from '../types';
import type { WompiWebhookPayload } from '../types';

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

export class PaymentsService {
  /**
   * Creates a checkout session for an order
   */
  async createCheckout(orderId: string) {
    try {
      // Get order
      const order = await ordersService.getOrderById(orderId);

      if (order.status !== OrderStatus.CREATED) {
        throw new Error(`Order is not in CREATED status. Current status: ${order.status}`);
      }

      // Convert amount to cents
      const amountInCents = Math.round(parseFloat(order.totalAmount) * 100);

      // Create redirect URL
      const redirectUrl = `${process.env.FRONTEND_URL}/payment/callback?orderId=${orderId}`;

      // Create checkout in Wompi
      const checkout = await wompiService.createCheckout(
        amountInCents,
        order.currency,
        order.customerEmail,
        order.orderNumber,
        redirectUrl
      );

      // Update order with Wompi ID and set to PENDING
      await ordersService.updateOrderStatus(
        orderId,
        OrderStatus.PENDING,
        checkout.transactionId
      );

      logger.info({ orderId, transactionId: checkout.transactionId }, 'Checkout created');

      return {
        redirectUrl: checkout.redirectUrl,
        orderId: order.id,
        transactionId: checkout.transactionId,
      };
    } catch (error) {
      logger.error({ error, orderId }, 'Error creating checkout');
      throw error;
    }
  }

  /**
   * Processes webhook event from Wompi
   */
  async processWebhook(payload: WompiWebhookPayload, _signature: string) {
    try {
      const transaction = payload.data.transaction;
      const transactionId = transaction.id;
      const eventId = `${transactionId}-${payload.event}`;

      // Check if event was already processed (idempotency)
      const existingEvent = await prisma.paymentEvent.findUnique({
        where: { eventId },
      });

      if (existingEvent) {
        logger.info({ eventId }, 'Webhook event already processed (idempotency)');
        return { processed: false, reason: 'already_processed' };
      }

      // Find order by Wompi transaction ID
      const order = await ordersService.getOrderByWompiId(transactionId);

      if (!order) {
        logger.warn({ transactionId }, 'Order not found for webhook transaction');
        throw new Error(`Order not found for transaction: ${transactionId}`);
      }

      // Map Wompi status to OrderStatus
      let orderStatus: OrderStatus;
      switch (payload.event) {
        case 'transaction.approved':
          orderStatus = OrderStatus.APPROVED;
          break;
        case 'transaction.declined':
        case 'transaction.voided':
          orderStatus = OrderStatus.DECLINED;
          break;
        case 'transaction.pending':
          orderStatus = OrderStatus.PENDING;
          break;
        default:
          logger.warn({ event: payload.event }, 'Unknown webhook event type');
          orderStatus = OrderStatus.PENDING;
      }

      // Update order status
      await ordersService.updateOrderStatus(order.id, orderStatus);

      // Store webhook event for idempotency
      await prisma.paymentEvent.create({
        data: {
          orderId: order.id,
          eventId,
          eventType: payload.event,
          wompiData: payload as unknown as object,
        },
      });

      logger.info(
        { orderId: order.id, event: payload.event, status: orderStatus },
        'Webhook processed successfully'
      );

      return { processed: true, orderId: order.id, status: orderStatus };
    } catch (error) {
      logger.error({ error, payload }, 'Error processing webhook');
      throw error;
    }
  }
}

export default new PaymentsService();
