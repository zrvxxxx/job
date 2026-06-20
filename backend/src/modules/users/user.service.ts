import type { UserRegisterData } from './dto/user-register.dto.js';
import UserRepository from './user.repository.js';

import UserAlreadyExistsError from '@/errors/user-already-exist-error.js';

class UserService {
  constructor(private readonly UserRepository: UserRepository) {}

  async register(UserRegisterData: UserRegisterData) {
    const { name, email } = UserRegisterData;

    const isUserExists = await this.UserRepository.existsByEmailOrUsername({ name, email });
    if (isUserExists) {
      throw new UserAlreadyExistsError('Такой пользователь уже существует');
    }

    return await this.UserRepository.create(UserRegisterData);
  }
}

export default UserService;
