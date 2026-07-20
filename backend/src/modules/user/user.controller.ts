import { Router, type Request, type Response } from 'express';

import asyncHandler from '@/utills/asyncHandler.js';

import { UserRegisterDto } from './dto/user-register.dto.js';
import type UserService from './user.service.js';

class UserController {
  public readonly router = Router();

  constructor(private readonly userService: UserService) {
    this.initRoutes();
  }

  private initRoutes() {
    this.router.post('/', asyncHandler(this.register.bind(this)));
  }

  async register(req: Request, res: Response) {
    const userRegisterDto = UserRegisterDto.create(req.body);

    const userAndTokenData = await this.userService.register(userRegisterDto);

    res.status(201).json({
      success: true,
      data: userAndTokenData,
    });
  }
}

export default UserController;
