import type CompanyRepository from './company.repository.js';
import type { CreateCompanyData } from './company.types.js';

class CompanyService {
  constructor(private readonly companyRepository: CompanyRepository) { }

  async register(registerData: CreateCompanyData) {
    return await this.companyRepository.create(registerData);
  }
}

export default CompanyService;
