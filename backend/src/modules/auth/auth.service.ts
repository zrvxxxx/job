import bcrypt from 'bcrypt';
import { jwtVerify } from 'jose';

import env from '@/config/env.js';
import generateAccessToken from '@/config/jwt.js';
import UnauthorizedError from '@/errors/UnauthorizedError.js';
import type { AuthTokenPayload } from '@/types/token.js';

import type UserRepository from '../user/user.repository.js';

import type { AuthLoginPayload } from './dto/auth-login.dto.js';

class AuthService {
  constructor(private readonly userRepository: UserRepository) { }

  async login({ identifier, password }: AuthLoginPayload) {
    const user = await this.userRepository.getByIdentifier(identifier);
    if (!user) {
      throw new UnauthorizedError('Неверный логин или пароль');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new UnauthorizedError('Неверный логин или пароль');
    }

    const token = await generateAccessToken({
      type: 'user',
      data: {
        userId: user.id,
        username: user.name,
      }
    });

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
      },
    };
  }

  async getMe(token: string) {
    const { payload }: { payload: AuthTokenPayload } = 
      await jwtVerify(token, env.JWT_SECRET);

    if(payload.type !== 'user') {
      throw new Error()
    }

    const { 
      data: { userId, username } 
    } = payload

    return { id: userId, name: username };
  }
}

export default AuthService;
