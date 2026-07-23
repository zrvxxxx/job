import { type Request, type Response } from 'express';
import { Router } from 'express';

import authenticate from '@/middlewares/authenticate.js';
import type { AuthenticatedRequest } from '@/types/express.js';
import asyncHandler from '@/utills/asyncHandler.js';

import { VacancyCreateDto } from './dto/vacancy-create.dto.js';
import { getVacancyByIdDto } from './dto/vacancy-get-with-company.dto.js';
import { vacancyGetDto } from './dto/vacancy-get.dto.js';
import type VacancyService from './vacancy.service.js';
import type { GetWithCompanyRequest } from './vacancy.types.js';

class VacancyController {
  public readonly router = Router();

  constructor(private readonly vacancyService: VacancyService) {
    this.initRoutes();
  }

  private initRoutes() {
    this.router.get('/', asyncHandler(this.get.bind(this)));
    this.router.get('/my', authenticate, asyncHandler(this.getMine.bind(this)));
    this.router.get('/:id', asyncHandler(this.getWithCompany.bind(this)))
    this.router.post('/', authenticate, asyncHandler(this.create.bind(this)));
  }

  async create(req: AuthenticatedRequest, res: Response) {
    const vacancyData = VacancyCreateDto(req.body);

    const vacancy = await this.vacancyService.create({
      ...vacancyData,
      creatorId: req.user.userId,
    });

    res.status(201).json({
      success: true,
      data: vacancy,
    });
  }

  async get(req: Request, res: Response) {
    const options = vacancyGetDto(req.query);

    const vacancies = await this.vacancyService.get(options);

    res.status(200).json({
      success: true,
      data: vacancies,
    });
  }

  async getMine(req: AuthenticatedRequest, res: Response) {
    const userId = req.user.userId;

    const vacancies = await this.vacancyService.getMine(userId);

    res.status(200).json({
      success: true,
      data: vacancies,
    });
  }

  async getWithCompany(req: Request<GetWithCompanyRequest>, res: Response) {
    const id = getVacancyByIdDto(req.params).id
    
    const vacancyAndCompanyData = await this.vacancyService.getWithCompany(id)
    
    res.status(200).json({
      success: true,
      data: vacancyAndCompanyData,
    });
  }
}

export default VacancyController;
