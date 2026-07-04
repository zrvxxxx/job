import { SignJWT } from 'jose';

import type { AuthTokenPayload } from '@/types/token.js';

import env from './env.js';

const generateAccessToken = async (tokenOptions: AuthTokenPayload) => {
  return await new SignJWT(tokenOptions as any)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('24h')
    .sign(env.JWT_SECRET);
};

export default generateAccessToken;
