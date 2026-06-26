import { Router, type Request, type Response } from 'express';

import asyncHandler from '@/utills/async-handler.js';

import type AuthService from './auth.service.js';
import { extractToken } from './auth.utils.js';
import { AuthLoginDto } from './dto/auth-login.dto.js';

class AuthController {
  public readonly router = Router();

  constructor(private readonly authService: AuthService) {
    this.initRoutes();
  }

  private initRoutes() {
    this.router.post('/', asyncHandler(this.login.bind(this)));
    this.router.get('/me', asyncHandler(this.getMe.bind(this)));
  }

  async login(req: Request, res: Response) {
    const authLoginDto = AuthLoginDto.create(req.body);
    const token = await this.authService.login(authLoginDto);
    res.status(201).json({
      success: true,
      data: {
        token,
      },
    });
  }

  async getMe(req: Request, res: Response) {
    const userData = await this.authService.getMe(extractToken(req));
    res.status(201).json({
      success: true,
      data: userData,
    });
  }
}

export default AuthController;
