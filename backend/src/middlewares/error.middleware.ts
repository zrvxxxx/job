import type { Response, Request, NextFunction } from 'express';

import UserAlreadyExistsError from '@/errors/user-already-exist-error.js';

const errorMiddleware = (error: Error, _req: Request, res: Response, _next: NextFunction) => {
  if (error instanceof UserAlreadyExistsError) {
    return res.status(error.status).json({
      success: false,
      message: error.message,
    });
  }

  return res.status(500).json({
    success: false,
    message: 'Ошибка сервера',
  });
};

export default errorMiddleware;
