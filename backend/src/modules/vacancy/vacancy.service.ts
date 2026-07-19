import ConflictError from '@/errors/ConflictError.js';

import type { VacancyGet } from './dto/vacancy-get.dto.js';
import type VacancyRepository from './vacancy.repository.js';
import type { VacancyCreationPayload } from './vacancy.types.js';

class VacancyService {
  constructor(private readonly vacancyRepository: VacancyRepository) {}

  async create(dataForCreationVacancy: VacancyCreationPayload) {
    const { title, salary, location, description, companyId } = dataForCreationVacancy;

    const options = {
      title,
      salary,
      location,
      description,
      companyId,
    };

    const isVacancyExists = await this.vacancyRepository.existsByOptions(options);
    if (isVacancyExists) {
      throw new ConflictError('у вас уже существует такая вакансия');
    }

    return await this.vacancyRepository.create(dataForCreationVacancy);
  }

  async get(options: VacancyGet) {
    return await this.vacancyRepository.get(options);
  }

  async getMine(userId: string) {
    return await this.vacancyRepository.getAllByUserId(userId);
  }
}

export default VacancyService;
