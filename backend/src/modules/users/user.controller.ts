import { Router, type Request, type Response } from 'express';

import type UserService from './user.service.js';
import { UserRegisterDto } from './dto/user-register.dto.js';

class UserController {
  public readonly router = Router();

  constructor(private readonly UserService: UserService) {}

  async initRoutes() {
    this.router.post('/', this.register);
  }

  async register(req: Request, res: Response) {
    try {
        const userRegisterDto = UserRegisterDto.create(req.body)
        await this.UserService.register(userRegisterDto)
        res.status(201).json({
            success: true,
        })
    } catch {
        res.status(400).json({
            success: false,
        })
    }
  }
}

export default UserController;
