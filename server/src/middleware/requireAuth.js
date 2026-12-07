import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { User } from '../models/User.js';
import { notSignedIn } from '../utils/httpError.js';

export async function requireAuth(req, _res, next) {
  const token = req.cookies?.[config.cookieName];
  if (!token) return next(notSignedIn());
  try {
    const payload = jwt.verify(token, config.jwtSecret);
    // Confirm the user still exists (spec: stale token → 401).
    const user = await User.findById(payload.sub).lean();
    if (!user) return next(notSignedIn());
    req.user = { id: String(user._id), username: user.username };
    next();
  } catch {
    next(notSignedIn());
  }
}