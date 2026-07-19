import type { CreateVacancy } from './dto/vacancy-create.dto.js';

export type VacancyCreationPayload = CreateVacancy & { creatorId: string };

export interface VacancyOptions {
  title: string;
  salary: string;
  location: string;
  description: string;
  companyId: string;
}
