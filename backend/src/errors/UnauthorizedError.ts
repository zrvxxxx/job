import AppError from './AppError.js';

class UnauthorizedError extends AppError {
  constructor(message: string) {
    super(401, message);
  }
}

export default UnauthorizedError;
