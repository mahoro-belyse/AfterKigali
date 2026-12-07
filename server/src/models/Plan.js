import mongoose from 'mongoose';

// One document per user who has saved a plan.
// We store the user id as _id so a user can only ever have one plan doc.
const PlanSchema = new mongoose.Schema(
  {
    _id: { type: String },             // userId
    clubIds: { type: [String], default: [] },
    updatedAt: { type: Date, default: () => new Date() },
  },
  { versionKey: false }
);

export const Plan = mongoose.model('Plan', PlanSchema);