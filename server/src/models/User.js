import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
  {
    _id: { type: String },            // uuid string from crypto.randomUUID()
    username: { type: String, required: true },
    usernameLower: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    createdAt: { type: Date, default: () => new Date() },
  },
  { versionKey: false }
);

UserSchema.set('toJSON', {
  transform: (_doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.passwordHash;
    delete ret.usernameLower;
    return ret;
  },
});

export const User = mongoose.model('User', UserSchema);