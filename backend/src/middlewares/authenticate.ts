import type { Request, Response, NextFunction } from 'express';
import { jwtVerify } from 'jose';

import env from '@/config/env.js';
import { extractToken } from '@/modules/auth/auth.utils.js';

const authenticate = async (req: Request, _res: Response, next: NextFunction) => {
  try {
    const token = extractToken(req);

    const { payload } = await jwtVerify(token, env.JWT_SECRET);

    req.user = payload;

    next();
  } catch (error) {
    next(error);
  }
};

export default authenticate;
