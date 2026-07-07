import ConflictError from '@/errors/ConflictError.js';
import type CompanyRepository from './company.repository.js';
import type { CompanyRegister } from './dto/company-register.dto.js';

class CompanyService {
  constructor(private readonly companyRepository: CompanyRepository) {}

  async register(registerData: CompanyRegister) {
    const isCompanyExists = await this.companyRepository.existsByEmail(registerData.email)
    if(isCompanyExists) {
      throw new ConflictError('компания с такой почтой уже существует')
    }

    return this.companyRepository.create(registerData);
  }
}

export default CompanyService;
