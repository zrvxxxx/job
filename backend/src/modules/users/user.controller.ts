import { Router } from 'express';

import type UserService from './user.service.js';

class UserController {
  public readonly router = Router();

  constructor(private readonly UserService: UserService) {}

  async initRoutes() {
    this.router.post('/');
  }
}

export default UserController;
