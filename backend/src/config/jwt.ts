import { SignJWT } from 'jose';

import env from './env.js';

type AccessTokenPayload = {
  userId: string;
  username: string;
};

const secret = new TextEncoder().encode(env.JWT_SECRET);

const generateAccessToken = async (payload: AccessTokenPayload) => {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('24h')
    .sign(secret);
};

export default generateAccessToken;
