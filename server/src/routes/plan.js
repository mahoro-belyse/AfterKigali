import { Router } from 'express';
import { z } from 'zod';
import { requireAuth } from '../middleware/requireAuth.js';
import { validateBody } from '../middleware/validate.js';
import { HttpError } from '../utils/httpError.js';
import { getPlan, setPlan } from '../services/plansService.js';
import { allClubIdsExist } from '../services/clubsService.js';

const router = Router();

const PlanSchema = z.object({
  clubIds: z.array(z.string()).max(8, 'At most 8 clubs can be saved.'),
}).strict();

router.get('/', requireAuth, async (req, res, next) => {
  try { res.json({ clubIds: await getPlan(req.user.id) }); }
  catch (e) { next(e); }
});

router.put('/', requireAuth, validateBody(PlanSchema), async (req, res, next) => {
  try {
    const { clubIds } = req.body;
    if (!(await allClubIdsExist(clubIds))) {
      throw new HttpError(400, 'VALIDATION_ERROR',
        'The plan has an unknown club or too many clubs.');
    }
    const saved = await setPlan(req.user.id, clubIds);
    res.json({ clubIds: saved });
  } catch (e) { next(e); }
});

export default router;