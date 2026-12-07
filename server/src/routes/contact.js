import { Router } from 'express';
import { z } from 'zod';
import { validateBody } from '../middleware/validate.js';
import { contactLimiter } from '../middleware/rateLimits.js';
import { saveMessage } from '../services/messagesService.js';

const router = Router();

const ContactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(80, 'Please enter your name.'),
  email: z.string().trim().max(120, 'Please enter a valid email address.')
    .email('Please enter a valid email address.'),
  message: z.string().trim().min(5, 'Please write a message of at least 5 characters.')
    .max(1000, 'Please write a message of at least 5 characters.'),
}).strict();

router.post('/', contactLimiter, validateBody(ContactSchema), async (req, res, next) => {
  try {
    await saveMessage(req.body);
    res.status(201).json({
      saved: true,
      note: 'Your message was saved on the sample server. No email is sent.',
    });
  } catch (e) { next(e); }
});

export default router;