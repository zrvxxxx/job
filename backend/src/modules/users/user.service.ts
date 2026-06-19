import UserAlreadyExistsError from '@/errors/user-already-exist-error.js';
import type { UserRegister } from './dto/user-register.dto.js';
import UserRepository from './user.repository.js';

class UserService {
  constructor(private readonly UserRepository: UserRepository) {}

  async register(UserRegisterData: UserRegister) {
    const { name, email } = UserRegisterData;

    const isUserExists = await this.UserRepository.existsByEmailOrUsername({ name, email });
    if (isUserExists) {
      throw new UserAlreadyExistsError('Такой пользователь уже существует');
    }

    return await this.UserRepository.create(UserRegisterData);
  }
}

export default UserService;
