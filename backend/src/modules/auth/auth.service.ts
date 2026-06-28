import bcrypt from 'bcrypt';
import { jwtVerify } from 'jose';

import env from '@/config/env.js';
import generateAccessToken from '@/config/jwt.js';
import UnauthorizedError from '@/errors/unauthorized-error.js';

import type UserRepository from '../users/user.repository.js';

import type { AuthLoginPayload } from './dto/auth-login.dto.js';

class AuthService {
  constructor(private readonly userRepository: UserRepository) {}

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
      userId: user.id,
      username: user.name,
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
    const {
      payload: { userId, username },
    } = await jwtVerify(token, env.JWT_SECRET);

    return { id: userId, name: username };
  }
}

export default AuthService;
