import { Router, type Request, type Response } from 'express';

import { UserRegisterDto } from './dto/user-register.dto.js';
import type UserService from './user.service.js';

import asyncHandler from '@/utills/async-handler.js';

class UserController {
  public readonly router = Router();

  constructor(private readonly UserService: UserService) {
    this.initRoutes();
  }

  private initRoutes() {
    this.router.post('/', asyncHandler(this.register.bind(this)));
  }

  async register(req: Request, res: Response) {
    const userRegisterDto = UserRegisterDto.create(req.body);
    await this.UserService.register(userRegisterDto);
    res.status(201).json({
      success: true,
    });
  }
}

export default UserController;
