import { type Request } from 'express';

import UnauthorizedError from '@/errors/unauthorized-error.js';

export const extractToken = (req: Request) => {
  const authHeader = req.get('Authorization');

  if (!authHeader) {
    throw new UnauthorizedError('Токен отсутствует');
  }

  const [type, token] = authHeader.split(' ');

  if (type !== 'Bearer' || !token) {
    throw new UnauthorizedError('Некорректный токен');
  }

  return token;
};
