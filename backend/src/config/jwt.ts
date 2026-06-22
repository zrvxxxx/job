import { SignJWT } from 'jose';

import env from './env.js';

const secret = new TextEncoder().encode(env.JWT_SECRET);

const generateAccessToken = async () => {
  return await new SignJWT({})
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('24h')
    .sign(secret);
};

export default generateAccessToken;
