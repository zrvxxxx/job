import type { Response, Request, NextFunction } from 'express';
import { JWSInvalid, JWTExpired, JWTInvalid } from 'jose/errors';
import { ZodError } from 'zod';

import AppError from '@/errors/AppError.js';

const error = (error: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(`[ERROR] ${error}`);
  
  if (error instanceof JWTExpired) {
    return res.status(401).json({
      success: false,
      message: 'Срок действия токена истек',
    });
  }

  if (error instanceof JWTInvalid || error instanceof JWSInvalid) {
    return res.status(401).json({
      success: false,
      message: 'Неверный токен авторизации',
    });
  }

  if (error instanceof ZodError) {
    return res.status(400).json({
      success: false,
      errors: error.issues.map((issue) => ({
        field: issue.path[0],
        message: issue.message,
      })),
    });
  }

  if (error instanceof AppError) {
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

export default error;
