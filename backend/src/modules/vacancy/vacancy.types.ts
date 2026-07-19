import type { CreateVacancy } from './dto/vacancy-create.dto.js';

export type VacancyCreationPayload = CreateVacancy & { creatorId: string };
