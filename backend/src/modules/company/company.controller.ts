import { Router, type Response } from 'express';

import authenticate from '@/middlewares/authenticate.js';
import type { AuthenticatedRequest } from '@/types/express.js';
import asyncHandler from '@/utills/asyncHandler.js';

import type CompanyService from './company.service.js';
import { companyRegisterDto } from './dto/company-register.dto.js';

class CompanyController {
  public readonly router = Router();

  constructor(private readonly companyService: CompanyService) {
    this.initRoutes();
  }

  private initRoutes() {
    this.router.get('/my', authenticate, asyncHandler(this.getMine.bind(this)));
    this.router.post('/', authenticate, asyncHandler(this.register.bind(this)));
  }

  async register(req: AuthenticatedRequest, res: Response) {
    const registerCompanyData = companyRegisterDto(req.body);

    const userId = req.user.userId;

    const company = await this.companyService.register({
      ...registerCompanyData,
      ownerUserId: userId,
    });

    res.status(201).json({
      success: true,
      data: company,
    });
  }

  async getMine(req: AuthenticatedRequest, res: Response) {
    const userId = req.user.userId;

    const companies = await this.companyService.getMine(userId);

    res.status(200).json({
      success: true,
      data: companies,
    });
  }
}

export default CompanyController;
