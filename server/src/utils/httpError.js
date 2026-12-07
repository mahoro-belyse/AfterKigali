// Small helper: throw an error that the error handler understands.
export class HttpError extends Error {
  constructor(status, code, message, fields) {
    super(message);
    this.status = status;
    this.code = code;
    this.fields = fields;
  }
}

export const badRequest = (msg, fields) => new HttpError(400, 'VALIDATION_ERROR', msg, fields);
export const notSignedIn = () => new HttpError(401, 'NOT_SIGNED_IN', 'Please sign in first.');