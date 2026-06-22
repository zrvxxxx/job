import UnauthorizedError from "@/errors/unauthorized-error.js";
import type UserRepository from "../users/user.repository.js";
import type { AuthLoginData } from "./dto/auth-login.dto.js";

class AuthService {
  constructor(public readonly userRepository: UserRepository) {}

  async login({ identifier, password }: AuthLoginData) {
    const user = await this.userRepository.getByIdentifier(identifier)
    if(!user) throw new UnauthorizedError('Такого пользователя не существует')
  }
}

export default AuthService;
