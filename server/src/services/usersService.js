import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
import { User } from '../models/User.js';

// A dummy hash used when the username is unknown, so login timing is constant.
// bcrypt hash of "dummy-password-for-timing-only".
const DUMMY_HASH = '$2a$10$CwTycUXWue0Thq9StjUM0uJ8iVf5HhWf5Q0Xn5k7bH1QZuJb0q3Lm';

export async function createUser({ username, password }) {
  const passwordHash = await bcrypt.hash(password, 10);
  const id = crypto.randomUUID();
  const doc = await User.create({
    _id: id,
    username,
    usernameLower: username.toLowerCase(),
    passwordHash,
  });
  return { id: doc._id, username: doc.username };
}

export async function findById(id) {
  return User.findById(id).lean();
}

export async function findByUsernameInsensitive(username) {
  return User.findOne({ usernameLower: username.toLowerCase() }).lean();
}

// Always run bcrypt.compare, even when user is null.
export async function verifyPassword(user, password) {
  const hash = user ? user.passwordHash : DUMMY_HASH;
  const ok = await bcrypt.compare(password, hash);
  return Boolean(user) && ok;
}