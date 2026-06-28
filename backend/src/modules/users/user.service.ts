import bcrypt from 'bcrypt';

import generateAccessToken from '@/config/jwt.js';
import ConflictError from '@/errors/conflict-error.js';

import type { UserRegisterPayload } from './dto/user-register.dto.js';
import UserRepository from './user.repository.js';

class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async register(registerData: UserRegisterPayload) {
    const { name, email, password } = registerData;

    const isUserExists = await this.userRepository.existsByEmailOrUsername({ name, email });
    if (isUserExists) {
      throw new ConflictError('Такой пользователь уже существует');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await this.userRepository.create({ ...registerData, password: hashedPassword });
  
    const token = await generateAccessToken({
      userId: user.id,
      username: user.name,
    });

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
      }
    }
  }
}

export default UserService;
