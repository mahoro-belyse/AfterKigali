import { Plan } from '../models/Plan.js';

export async function getPlan(userId) {
  const doc = await Plan.findById(userId).lean();
  return doc ? doc.clubIds : [];
}

export async function setPlan(userId, clubIds) {
  const cleaned = [...new Set(clubIds)];
  await Plan.findByIdAndUpdate(
    userId,
    { $set: { clubIds: cleaned, updatedAt: new Date() } },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  return cleaned;
}