import { Router } from 'express';
import { z } from 'zod';
import { listClubs } from '../services/clubsService.js';

const router = Router();

// Query is NEVER an error for clubs. We simply read the fields we understand.
const QuerySchema = z.object({
  q: z.string().optional(),
  activity: z.string().optional(),
  age: z.string().optional(),
  day: z.string().optional(),
  area: z.string().optional(),
  price: z.string().optional(),
  sort: z.string().optional(),
}).passthrough(); // extra query keys are fine; only body unknown fields matter

router.get('/', async (req, res, next) => {
  try {
    const parsed = QuerySchema.parse(req.query);
    const out = await listClubs(parsed);
    res.json(out);
  } catch (e) { next(e); }
});

export default router;