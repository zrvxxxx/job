import type { VacancyGet } from './dto/vacancy-get.dto.js';
import type VacancyRepository from './vacancy.repository.js';

class VacancyService {
  constructor(private readonly vacancyRepository: VacancyRepository) {}

  async get(options: VacancyGet) {
    return await this.vacancyRepository.get(options);
  }
}

export default VacancyService;
