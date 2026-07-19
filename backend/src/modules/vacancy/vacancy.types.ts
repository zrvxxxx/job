import type { CreateVacancy } from './dto/vacancy-create.dto.js';

export type VacancyOptions = CreateVacancy & { creatorId: string };