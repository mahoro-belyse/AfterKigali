// server/src/middleware/errorHandler.js

// 1. Handle unknown API routes
export function notFoundHandler(_req, res) {
  res.status(404).json({
    error: { code: 'NOT_FOUND', message: 'That API route does not exist.' },
  });
}

// 2. Handle malformed JSON
// 3. Handle our custom HttpErrors
// 4. Handle all other server errors
export function errorHandler(err, _req, res, _next) {
  // Malformed JSON comes from express.json() as a SyntaxError with `type`.
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      error: { code: 'BAD_REQUEST', message: 'The JSON body could not be read.' },
    });
  }

  // This is a validation or auth error we threw on purpose
  if (err.status && err.code) {
    const body = { error: { code: err.code, message: err.message } };
    if (err.fields) body.error.fields = err.fields;
    return res.status(err.status).json(body);
  }

  // Do not log secrets. Log the message + stack only in development.
  if (process.env.NODE_ENV !== 'production') {
    console.error('[server error]', err.message);
  }

  // Catch-all for unexpected crashes
  res.status(500).json({
    error: { code: 'SERVER_ERROR', message: 'Something went wrong on the server.' },
  });
}