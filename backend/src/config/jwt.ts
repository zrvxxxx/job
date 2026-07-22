import { SignJWT } from 'jose';

import env from './env.js';

export type AccessTokenPayload = {
  userId: string;
  username: string;
};

const generateAccessToken = async (payload: AccessTokenPayload) => {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('24h')
    .sign(env.JWT_SECRET);
};

export default generateAccessToken;
