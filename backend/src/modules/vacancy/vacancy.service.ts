import ConflictError from '@/errors/ConflictError.js';

import type { CreateVacancy } from './dto/vacancy-create.dto.js';
import type { VacancyGet } from './dto/vacancy-get.dto.js';
import type VacancyRepository from './vacancy.repository.js';

class VacancyService {
  constructor(private readonly vacancyRepository: VacancyRepository) {}

  async create(vacancyOptions: CreateVacancy) {
    const isVacancyExists = await this.vacancyRepository.existsByOptions(vacancyOptions);
    if (isVacancyExists) {
      throw new ConflictError('у вас уже существует такая вакансия');
    }

    return await this.vacancyRepository.create(vacancyOptions);
  }

  async get(options: VacancyGet) {
    const vacanciesAndCompanyNames = await this.vacancyRepository.get(options);

    return vacanciesAndCompanyNames.map((object) => {
      return {
        id: object.id,
        title: object.title,
        salary: object.salary,
        location: object.location,
        description: object.description,
        createdAt: object.created_at,
        companyName: object.company_name,
      };
    });
  }

  async getMine(userId: string) {
    const vacanciesAndCompanyNames = await this.vacancyRepository.getAllByUserId(userId);

    return vacanciesAndCompanyNames.map((object) => {
      return {
        id: object.id,
        title: object.title,
        salary: object.salary,
        location: object.location,
        description: object.description,
        createdAt: object.created_at,
        companyName: object.company_name,
      };
    });
  }

  async getWithCompany(vacancyId: string) {
    const {
      id,
      title,
      salary,
      location,
      description,
      created_at,
      company_id,
      company_name,
      company_created_at,
    } = await this.vacancyRepository.getById(vacancyId);

    return {
      id,
      title,
      salary,
      location,
      description,
      createdAt: created_at,

      company: {
        id: company_id,
        name: company_name,
        createdAt: company_created_at,
      },
    };
  }
}

export default VacancyService;
