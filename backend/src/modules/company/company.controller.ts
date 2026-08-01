import { Router, type Response, type Request } from 'express';

import authenticate from '@/middlewares/authenticate.js';
import type { AuthenticatedRequest } from '@/types/express.js';
import asyncHandler from '@/utills/asyncHandler.js';

import type CompanyService from './company.service.js';
import type { GetRequest } from './company.types.js';
import { deleteCompanyDto } from './dto/company-delete.dto.js';
import { getCompanyDto } from './dto/company-get.dto.js';
import { companyRegisterDto } from './dto/company-register.dto.js';

class CompanyController {
  public readonly router = Router();

  constructor(private readonly companyService: CompanyService) {
    this.initRoutes();
  }

  private initRoutes() {
    this.router.get('/my', authenticate, asyncHandler(this.getMine.bind(this)));
    this.router.get('/:id', asyncHandler(this.getWithVacancies.bind(this)));
    this.router.post('/', authenticate, asyncHandler(this.register.bind(this)));
    this.router.delete('/:id', authenticate, asyncHandler(this.delete.bind(this)))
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

  async getWithVacancies(req: Request<GetRequest>, res: Response) {
    const id = getCompanyDto(req.params).id;

    const companyWithVacancies = await this.companyService.getWithVacancies(id);

    res.status(200).json({
      success: true,
      data: companyWithVacancies,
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

  async delete(req: AuthenticatedRequest, res: Response) {
    const userId = req.user.userId
    
    const companyId = deleteCompanyDto(req.params).id

    const deletedCompany = await this.companyService.delete(companyId, userId)

    res.status(200).json({
      success: true,
      data: deletedCompany,
    });
  }
}

export default CompanyController;
