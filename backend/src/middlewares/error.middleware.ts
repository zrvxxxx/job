import type { Response, Request, NextFunction } from 'express';

import ConflictError from '@/errors/conflict-error.js';

const errorMiddleware = (error: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(`[ERROR] ${error}`);

  if (error instanceof ConflictError) {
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
