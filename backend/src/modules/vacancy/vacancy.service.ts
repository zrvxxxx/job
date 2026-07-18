import type { VacancyGet } from './dto/vacancy-get.dto.js';
import type VacancyRepository from './vacancy.repository.js';

class VacancyService {
  constructor(private readonly vacancyRepository: VacancyRepository) {}

  async create() {
  }

  async get(options: VacancyGet) {
    return await this.vacancyRepository.get(options);
  }

  async getMine(userId: string) {
    return await this.vacancyRepository.getAllByUserId(userId);
  }
}

export default VacancyService;
