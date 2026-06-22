import type UserRepository from "../users/user.repository.js";
import type { AuthLoginData } from "./dto/auth-login.dto.js";

class AuthService {
  constructor(public readonly userRepository: UserRepository) {}

  async login(data: AuthLoginData) {
    
  }
}

export default AuthService;
