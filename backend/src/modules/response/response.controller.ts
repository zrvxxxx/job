import { Router, type Response } from 'express';

import authenticate from '@/middlewares/authenticate.js';
import type { AuthenticatedRequest } from '@/types/express.js';
import asyncHandler from '@/utills/asyncHandler.js';

import { responseCreateDto } from './dto/response-create.dto.js';
import { responseGetMineDto } from './dto/response-get-mine.dto.js';
import type ResponseService from './response.service.js';

class ResponseController {
  public readonly router = Router();

  constructor(private readonly responseService: ResponseService) {
    this.initRoutes();
  }

  private initRoutes() {
    this.router.get('/my', authenticate, asyncHandler(this.getMine.bind(this)));
    this.router.post('/', authenticate, asyncHandler(this.create.bind(this)));
  }

  async create(req: AuthenticatedRequest, res: Response) {
    const userId = req.user.userId;

    const vacancy = responseCreateDto(req.body);

    const response = await this.responseService.create(userId, vacancy.id);

    res.status(201).json({
      success: true,
      data: response,
    });
  }

  async getMine(req: AuthenticatedRequest, res: Response) {
    const userId = req.user.userId;

    const options = responseGetMineDto(req.query);

    const data = await this.responseService.getMine(options, userId);

    res.status(200).json({
      success: true,
      data,
    });
  }
}

export default ResponseController;
