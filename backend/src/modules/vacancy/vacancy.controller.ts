import { type Request, type Response } from 'express';
import { Router } from 'express';

import authenticate from '@/middlewares/authenticate.js';
import asyncHandler from '@/utills/asyncHandler.js';

import { vacancyGetDto } from './dto/vacancy-get.dto.js';
import type VacancyService from './vacancy.service.js';

class VacancyController {
  public readonly router = Router();

  constructor(private readonly vacancyService: VacancyService) {
    this.initRoutes();
  }

  private initRoutes() {
    this.router.get('/my', authenticate, asyncHandler(this.getMine.bind(this)));
    this.router.get('/', asyncHandler(this.get.bind(this)));
    this.router.post('/', authenticate, asyncHandler(this.create.bind(this)));
  }

  async create(req: Request, res: Response) {
    const vacancy = await this.vacancyService.create();

    res.status(201).json({
      success: true,
      data: {
        vacancy,
      },
    });
  }

  async get(req: Request, res: Response) {
    const options = vacancyGetDto(req.query);

    const vacancies = await this.vacancyService.get(options);

    res.status(201).json({
      success: true,
      data: {
        vacancies,
      },
    });
  }

  async getMine(req: Request, res: Response) {
    const userId = req.user.userId;

    const vacancies = await this.vacancyService.getMine(userId);

    res.status(200).json({
      success: true,
      data: {
        vacancies,
      },
    });
  }
}

export default VacancyController;
