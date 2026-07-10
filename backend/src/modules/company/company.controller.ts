import { Router, type Request, type Response } from 'express';

import asyncHandler from '@/utills/asyncHandler.js';

import type CompanyService from './company.service.js';
import { companyRegisterDto } from './dto/company-register.dto.js';
import authenticate from '@/middlewares/authenticate.js';

class CompanyController {
  public readonly router = Router();

  constructor(private readonly companyService: CompanyService) {
    this.initRoutes();
  }

  private initRoutes() {
    this.router.get('/my', authenticate)
    this.router.post('/', authenticate, asyncHandler(this.register.bind(this)));
  }

  async register(req: Request, res: Response) {
    const registerCompanyData = companyRegisterDto(req.body);

    const userId = req.user.userId

    const company = await this.companyService.register({
      ...registerCompanyData,
      ownerUserId: userId
    });

    res.status(201).json({
      success: true,
      data: {
        company,
      },
    });
  }
}

export default CompanyController;
