import type CompanyRepository from './company.repository.js';
import type { CompanyWithVacancies, CreateCompanyData } from './company.types.js';

class CompanyService {
  constructor(private readonly companyRepository: CompanyRepository) {}

  async register(registerData: CreateCompanyData) {
    return await this.companyRepository.create(registerData);
  }

  async getWithVacancies(companyId: string) {
    const companyWithVacancies = await this.companyRepository.getWithVacancies(companyId);

    const company = {
      id: (companyWithVacancies[0] as CompanyWithVacancies).company_id,
      name: (companyWithVacancies[0] as CompanyWithVacancies).company_name,
      description: (companyWithVacancies[0] as CompanyWithVacancies).company_description,
      createdAt: (companyWithVacancies[0] as CompanyWithVacancies).company_created_at,
    };

    const vacancies = companyWithVacancies.map((data) => {
      return {
        id: data.vacancy_id,
        title: data.vacancy_title,
        salary: data.vacancy_salary,
        location: data.vacancy_location,
        companyName: data.company_name,
      };
    });

    return {
      ...company,
      vacancies,
    };
  }

  async getMine(userId: string) {
    const companies = await this.companyRepository.getAllByUserId(userId);

    return companies.map((company) => {
      return {
        id: company.id,
        name: company.name,
        description: company.description,
        ownerUserId: company.owner_user_id,
        createdAt: company.created_at,
      };
    });
  }
}

export default CompanyService;
