import ForbiddenError from '@/errors/ForbiddenError.js';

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
      const {
        vacancy_id: id,
        vacancy_title: title,
        vacancy_salary: salary,
        vacancy_location: location,
        company_name: companyName,
      } = data;

      if (!id && !title && !salary && !location) {
        return;
      }

      return {
        id,
        title,
        salary,
        location,
        companyName,
      };
    });

    return {
      ...company,
      vacancies: vacancies[0] ? vacancies : [],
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

  async delete(companyId: string, userId: string) {
    const isCompanyOwner = await this.companyRepository.existsByIdAndUserId(companyId, userId);
    if (!isCompanyOwner) {
      throw new ForbiddenError('у вас нет прав на удаление этой компании');
    }

    return await this.companyRepository.delete(companyId);
  }
}

export default CompanyService;
