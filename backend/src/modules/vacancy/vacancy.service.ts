import type VacancyRepository from './vacancy.repository.js';

class VacancyService {
  constructor(private readonly vacancyRepository: VacancyRepository) {}

  async get() {
    return await this.vacancyRepository.get();
  }
}

export default VacancyService;
