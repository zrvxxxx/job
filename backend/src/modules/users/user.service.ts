import bcrypt from 'bcrypt';

import type { UserRegisterData } from './dto/user-register.dto.js';
import UserRepository from './user.repository.js';

import ConflictError from '@/errors/conflict-error.js';

class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async register(userRegisterData: UserRegisterData) {
    const { name, email, password } = userRegisterData;

    const isUserExists = await this.userRepository.existsByEmailOrUsername({ name, email });
    if (isUserExists) {
      throw new ConflictError('Такой пользователь уже существует');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    return await this.userRepository.create({ ...userRegisterData, password: hashedPassword });
  }
}

export default UserService;
