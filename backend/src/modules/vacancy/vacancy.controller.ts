import { type Request, type Response } from 'express';
import { Router } from 'express';

import asyncHandler from '@/utills/async-handler.js';

import type VacancyService from './vacancy.service.js';
import { VacancyGetDto } from './dto/vacancy-get.dto.js';

class VacancyController {
  public readonly router = Router();

  constructor(private readonly vacancyService: VacancyService) {
    this.initRoutes();
  }

  private initRoutes() {
    this.router.get('/', asyncHandler(this.get.bind(this)));
  }

  async get(req: Request, res: Response) {
    const vacancyGetDto = VacancyGetDto(req.query)
    const vacancies = await this.vacancyService.get(vacancyGetDto);
    res.status(201).json({
      success: false,
      data: {
        vacancies
      }
    });
  }
}

export default VacancyController;
