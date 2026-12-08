// Single place that opens/closes the MongoDB connection.
import mongoose from 'mongoose';
import { config } from './config.js';

export async function connectDb(uri = config.mongoUri) {
  mongoose.set('strictQuery', true);
  // 30 seconds timeout to prevent cold-start crashes on Render
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 30000 });
  return mongoose.connection;
}

export async function disconnectDb() {
  await mongoose.disconnect();
}