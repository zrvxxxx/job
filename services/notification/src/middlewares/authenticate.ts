import type { Response, NextFunction, RequestHandler } from 'express';
import { jwtVerify } from 'jose';

import env from '@/config/env.js';
import type { AccessTokenPayload } from '@/infrastructure/jwt/types.js';
import { extractToken } from '@/modules/auth/auth.utils.js';
import type { AuthenticatedRequest } from '@/types/express.js';

const authenticate = async (req: AuthenticatedRequest, _res: Response, next: NextFunction) => {
  try {
    const token = extractToken(req);

    const { payload } = await jwtVerify(token, env.JWT_SECRET);

    req.user = payload as AccessTokenPayload;

    next();
  } catch (error) {
    next(error);
  }
};

export default authenticate as RequestHandler;
