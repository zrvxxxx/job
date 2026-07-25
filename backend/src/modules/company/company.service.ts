import type CompanyRepository from './company.repository.js';
import type { CreateCompanyData } from './company.types.js';

class CompanyService {
  constructor(private readonly companyRepository: CompanyRepository) {}

  async register(registerData: CreateCompanyData) {
    return await this.companyRepository.create(registerData);
  }

  async get(companyId: string) {
    const company = await this.companyRepository.get(companyId);

    return {
      id: company.id,
      name: company.name,
      description: company.description,
      ownerUserId: company.owner_user_id,
      createdAt: company.created_at,
    };
  }

  async getMine(userId: string) {
    const companies = await this.companyRepository.getAllByUserId(userId);

    return companies.map(company => {
      return {
        id: company.id,
        name: company.name,
        description: company.description,
        ownerUserId: company.owner_user_id,
        createdAt: company.created_at,
      }
    })
  }
}

export default CompanyService;
