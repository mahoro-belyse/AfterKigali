// Builds the Express app; does NOT start listening.
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import { config } from './config.js';
import { generalLimiter } from './middleware/rateLimits.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';
import health from './routes/health.js';
import clubs from './routes/clubs.js';
import auth from './routes/auth.js';
import plan from './routes/plan.js';
import contact from './routes/contact.js';

export function buildApp() {
  const app = express();
  app.disable('x-powered-by');
  app.use(helmet());
  app.use(cors({ origin: config.clientOrigin, credentials: true }));
  if (!config.isProduction) app.use(morgan('dev'));
  app.use(express.json({ limit: '10kb' }));
  app.use(cookieParser());

  app.use(generalLimiter);
  app.use('/api/health', health);
  app.use('/api/clubs', clubs);
  app.use('/api/auth', auth);
  app.use('/api/plan', plan);
  app.use('/api/contact', contact);

  app.use('/api', notFoundHandler);
  app.use(errorHandler);
  return app;
}