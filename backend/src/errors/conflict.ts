import AppError from './app.js';

class ConflictError extends AppError {
  constructor(message: string) {
    super(409, message);
  }
}

export default ConflictError;
