import bcrypt from 'bcrypt';

import UnauthorizedError from '@/errors/unauthorized-error.js';

import type UserRepository from '../users/user.repository.js';

import type { AuthLoginData } from './dto/auth-login.dto.js';
import generateAccessToken from '@/config/jwt.js';

class AuthService {
  constructor(private readonly userRepository: UserRepository) {}

  async login({ identifier, password }: AuthLoginData) {
    const user = await this.userRepository.getByIdentifier(identifier);
    if (!user) {
      throw new UnauthorizedError('Неверный логин или пароль');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new UnauthorizedError('Неверный логин или пароль');
    }

    return await generateAccessToken(user.name)
  }
}

export default AuthService;
