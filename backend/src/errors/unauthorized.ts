import AppError from './app.js';

class UnauthorizedError extends AppError {
  constructor(message: string) {
    super(401, message);
  }
}

export default UnauthorizedError;
