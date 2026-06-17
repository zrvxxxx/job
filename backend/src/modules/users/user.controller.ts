import { Router, type Request, type Response } from 'express';

import { UserRegisterDto } from './dto/user-register.dto.js';
import type UserService from './user.service.js';

class UserController {
  public readonly router = Router();

  constructor(private readonly UserService: UserService) {
    this.initRoutes();
  }

  private initRoutes() {
    this.router.post('/', this.register.bind(this));
  }

  async register(req: Request, res: Response) {
    try {
      const userRegisterDto = UserRegisterDto.create(req.body);
      await this.UserService.register(userRegisterDto);
      res.status(201).json({
        success: true,
      });
    } catch (error: any) {
      console.error(error);
      res.status(400).json({
        success: false,
      });
    }
  }
}

export default UserController;
