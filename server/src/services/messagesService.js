import crypto from 'node:crypto';
import { Message } from '../models/Message.js';

export async function saveMessage({ name, email, message }) {
  const doc = await Message.create({
    _id: crypto.randomUUID(),
    name, email, message,
  });
  return { id: doc._id };
}