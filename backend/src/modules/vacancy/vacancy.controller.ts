import { type Request, type Response } from 'express';
import { Router } from 'express';

import asyncHandler from '@/utills/async-handler.js';

import type VacancyService from './vacancy.service.js';

class VacancyController {
  public readonly router = Router();

  constructor(private readonly vacancyService: VacancyService) {
    this.initRoutes();
  }

  private initRoutes() {
    this.router.get('/', asyncHandler(this.get.bind(this)));
  }

  async get(req: Request, res: Response) {
    await this.vacancyService.get();
    res.status(201).json({
      success: false,
    });
  }
}

export default VacancyController;
