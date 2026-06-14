import type UserRepository from './user.repository.js';

class UserService {
  constructor(private readonly UserRepository: UserRepository) {}
}

export default UserService;
