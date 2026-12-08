import { Router } from 'express';
import { z } from 'zod';
import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { validateBody } from '../middleware/validate.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { authLimiter } from '../middleware/rateLimits.js';
import { HttpError } from '../utils/httpError.js';
import {
  createUser, findByUsernameInsensitive, findById, verifyPassword,
} from '../services/usersService.js';

const router = Router();

const UsernameMsg = 'Choose a nickname of 3 to 20 characters, using letters, numbers, dashes, or underscores.';
const PasswordShortMsg = 'Use at least 8 characters for your password.';
const PasswordLongMsg = 'Use a password of at most 72 characters.';

const RegisterSchema = z.object({
  username: z.string().trim().regex(/^[A-Za-z0-9_-]{3,20}$/, UsernameMsg),
  password: z.string().min(8, PasswordShortMsg).max(72, PasswordLongMsg),
}).strict();

const LoginSchema = z.object({
  username: z.string(),
  password: z.string(),
}).strict();

function setAuthCookie(res, user) {
  const token = jwt.sign(
    { sub: user.id, username: user.username },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn }
  );
  res.cookie(config.cookieName, token, {
    httpOnly: true,
    // 'none' is required for cross-domain (Netlify -> Render) in production
    // 'lax' is required for localhost development
    sameSite: config.isProduction ? 'none' : 'lax', 
    path: '/',
    secure: config.isProduction,
    maxAge: config.cookieMaxAgeMs,
  });
}
// POST /api/auth/register
router.post('/register', authLimiter, validateBody(RegisterSchema), async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const existing = await findByUsernameInsensitive(username);
    if (existing) {
      throw new HttpError(409, 'USERNAME_TAKEN', 'That nickname is already taken.', {
        username: 'That nickname is already taken. Please choose another.',
      });
    }
    const user = await createUser({ username, password });
    setAuthCookie(res, user);
    res.status(201).json({ user });
  } catch (e) {
    // Handle rare race: duplicate key from Mongo unique index.
    if (e?.code === 11000) {
      return next(new HttpError(409, 'USERNAME_TAKEN', 'That nickname is already taken.', {
        username: 'That nickname is already taken. Please choose another.',
      }));
    }
    next(e);
  }
});

// POST /api/auth/login
router.post('/login', authLimiter, validateBody(LoginSchema), async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const user = await findByUsernameInsensitive(username);
    const ok = await verifyPassword(user, password); // always runs bcrypt.compare
    if (!ok) {
      throw new HttpError(401, 'INVALID_CREDENTIALS', 'The nickname or password is not correct.');
    }
    const safe = { id: String(user._id), username: user.username };
    setAuthCookie(res, safe);
    res.json({ user: safe });
  } catch (e) { next(e); }
});


// POST /api/auth/logout
router.post('/logout', (_req, res) => {
  res.clearCookie(config.cookieName, { 
    path: '/',
    sameSite: config.isProduction ? 'none' : 'lax',
    secure: config.isProduction
  });
  res.status(204).end();
});

// GET /api/auth/me
router.get('/me', requireAuth, async (req, res, next) => {
  try {
    const user = await findById(req.user.id);
    if (!user) {
      return next(new HttpError(401, 'NOT_SIGNED_IN', 'Please sign in first.'));
    }
    res.json({ user: { id: String(user._id), username: user.username } });
  } catch (e) { next(e); }
});

export default router;