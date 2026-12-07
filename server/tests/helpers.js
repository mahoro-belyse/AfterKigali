// Shared test setup. Connects to a SEPARATE Mongo database so your real data
// is never touched. Set these env vars BEFORE importing config/app.
import mongoose from 'mongoose';

export function testEnv() {
  process.env.NODE_ENV = 'test';
  process.env.JWT_SECRET = 'test-secret-0123456789-0123456789-abcdef';
  process.env.JWT_EXPIRES_IN = '1h';
  process.env.MONGOD}