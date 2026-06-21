import bcrypt from 'bcrypt';

import type { UserRegisterData } from './dto/user-register.dto.js';
import UserRepository from './user.repository.js';

import UserAlreadyExistsError from '@/errors/user-already-exist-error.js';

class UserService {
  constructor(private readonly UserRepository: UserRepository) {}

  async register(UserRegisterData: UserRegisterData) {
    const { name, email, password } = UserRegisterData;

    const isUserExists = await this.UserRepository.existsByEmailOrUsername({ name, email });
    if (isUserExists) {
      throw new UserAlreadyExistsError('Такой пользователь уже существует');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    return await this.UserRepository.create({ ...UserRegisterData, password: hashedPassword });
  }
}

export default UserService;
