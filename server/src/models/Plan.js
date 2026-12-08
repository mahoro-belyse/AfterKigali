import mongoose from 'mongoose';


const PlanSchema = new mongoose.Schema(
  {
    _id: { type: String },             // userId
    clubIds: { type: [String], default: [] },
    updatedAt: { type: Date, default: () => new Date() },
  },
  { versionKey: false }
);

export const Plan = mongoose.model('Plan', PlanSchema);