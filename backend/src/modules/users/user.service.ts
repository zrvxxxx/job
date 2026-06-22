import bcrypt from 'bcrypt';

import ConflictError from '@/errors/conflict-error.js';

import type { UserRegisterData } from './dto/user-register.dto.js';
import UserRepository from './user.repository.js';


class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async register(registerData: UserRegisterData) {
    const { name, email, password } = registerData;

    const isUserExists = await this.userRepository.existsByEmailOrUsername({ name, email });
    if (isUserExists) {
      throw new ConflictError('Такой пользователь уже существует');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    return await this.userRepository.create({ ...registerData, password: hashedPassword });
  }
}

export default UserService;
