// Reads and checks environment variables.
// If something required is missing or too weak, we stop with a clear message.
import 'dotenv/config';

function required(name) {
  const v = process.env[name];
  if (!v) {
    throw new Error(`Missing environment variable ${name}. Copy .env.example to .env.`);
  }
  return v;
}

const nodeEnv = process.env.NODE_ENV || 'development';
const jwtSecret = required('JWT_SECRET');

// The spec says the JWT secret must be at least 32 characters.
if (jwtSecret.length < 32) {
  throw new Error('JWT_SECRET must be at least 32 characters long.');
}

const mongoUri = required('MONGODB_URI');

export const config = {
  port: Number(process.env.PORT || 3001),
  nodeEnv,
  isProduction: nodeEnv === 'production',
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  mongoUri,
  cookieName: 'afterclass_token',
  cookieMaxAgeMs: 7 * 24 * 60 * 60 * 1000, // 7 days
  // Tests override this with a smaller number.
  rateLimits: {
    auth: Number(process.env.RATE_AUTH || 10),
    contact: Number(process.env.RATE_CONTACT || 5),
    general: Number(process.env.RATE_GENERAL || 200),
  },
};