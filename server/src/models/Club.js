import mongoose from 'mongoose';

const ClubSchema = new mongoose.Schema(
  {
    _id: { type: String },            // we use the public id ("club-001") as _id
    name: { type: String, required: true },
    activity: { type: String, required: true },
    ageMin: { type: Number, required: true },
    ageMax: { type: Number, required: true },
    days: { type: [String], required: true },
    area: { type: String, required: true },
    description: { type: String, required: true },
    priceMonthly: { type: Number, required: true },
    contact: { type: String, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
  },
  { versionKey: false, timestamps: false }
);

// Expose `id` field (string) to keep the JSON identical to the spec.
ClubSchema.set('toJSON', {
  virtuals: false,
  transform: (_doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
    return ret;
  },
});

export const Club = mongoose.model('Club', ClubSchema);