import rateLimit from 'express-rate-limit';
import { config } from '../config.js';

// express-rate-limit sends its own 429 by default; we override the body
// so it matches the required error shape.
function makeLimiter(limit, windowMs = 60_000) {
  return rateLimit({
    windowMs,
    limit,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    handler: (_req, res) => {
      res.status(429).json({
        error: {
          code: 'RATE_LIMITED',
          message: 'Too many requests. Please slow down and try again shortly.',
        },
      });
    },
  });
}

export const authLimiter = makeLimiter(config.rateLimits.auth);
export const contactLimiter = makeLimiter(config.rateLimits.contact);
export const generalLimiter = makeLimiter(config.rateLimits.general);