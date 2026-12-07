import mongoose from 'mongoose';

const MessageSchema = new mongoose.Schema(
  {
    _id: { type: String },             // uuid
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
    createdAt: { type: Date, default: () => new Date() },
  },
  { versionKey: false }
);

export const Message = mongoose.model('Message', MessageSchema);