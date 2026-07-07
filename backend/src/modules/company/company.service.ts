import bcrypt from 'bcrypt'

import ConflictError from '@/errors/ConflictError.js';

import type CompanyRepository from './company.repository.js';
import type { CompanyRegister } from './dto/company-register.dto.js';

class CompanyService {
  constructor(private readonly companyRepository: CompanyRepository) { }

  async register(registerData: CompanyRegister) {
    const { email, password } = registerData

    const isCompanyExists = await this.companyRepository.existsByEmail(email)
    if (isCompanyExists) {
      throw new ConflictError('компания с такой почтой уже существует')
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    return this.companyRepository.create({ ...registerData, password: hashedPassword });
  }
}

export default CompanyService;
