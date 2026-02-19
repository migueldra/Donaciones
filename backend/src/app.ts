import Fastify from 'fastify';
import cors from '@fastify/cors';
import rateLimit from '@fastify/rate-limit';
import { errorHandler } from './middleware/error-handler';
import { ordersRoutes } from './routes/orders.routes';
import { paymentsRoutes } from './routes/payments.routes';
import env from './config/env';
import logger from './utils/logger';

const app = Fastify({
  logger: false, // We use pino directly
  requestIdLogLabel: 'reqId',
  requestIdHeader: 'x-request-id',
});

// Register plugins
app.register(cors, {
  origin: env.FRONTEND_URL,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
});

app.register(rateLimit, {
  max: 100, // Limit each IP to 100 requests per windowMs
  timeWindow: '1 minute',
  errorResponseBuilder: (_request, context) => {
    return {
      error: 'RATE_LIMIT_EXCEEDED',
      message: `Rate limit exceeded, retry in ${context.ttl} seconds`,
    };
  },
});


// Health check
app.get('/health', async () => {
  return { status: 'ok', timestamp: new Date().toISOString() };
});

// API routes
app.register(async (fastify) => {
  fastify.register(async (f) => {
    f.addHook('onRequest', async (request) => {
      logger.info(
        {
          method: request.method,
          url: request.url,
          ip: request.ip,
        },
        'Incoming request'
      );
    });
  });

  await fastify.register(ordersRoutes, { prefix: '/api' });
  await fastify.register(paymentsRoutes, { prefix: '/api' });
});

// Error handler
app.setErrorHandler(errorHandler);

// Start server
const start = async () => {
  try {
    await app.listen({ port: env.PORT, host: '0.0.0.0' });
    logger.info(
      {
        port: env.PORT,
        environment: env.NODE_ENV,
        frontendUrl: env.FRONTEND_URL,
      },
      '🚀 Server started successfully'
    );
  } catch (err) {
    logger.error({ err }, 'Error starting server');
    process.exit(1);
  }
};

start();

export default app;
