import { HttpError } from '../utils/httpError.js';

export function validateBody(schema) {
  return (req, _res, next) => {
    const parsed = schema.safeParse(req.body ?? {});
    if (!parsed.success) {
      const fields = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] || '_';
        if (!fields[key]) fields[key] = issue.message;
      }
      const msg = fields._ ? fields._ : 'Please check the highlighted fields.';
      return next(new HttpError(400, 'VALIDATION_ERROR', msg, fields));
    }
    req.body = parsed.data;
    next();
  };
}