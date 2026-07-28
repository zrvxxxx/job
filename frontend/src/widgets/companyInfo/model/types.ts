import type { VacancyWithCompanyName } from '@/entities/vacancy/model/types';

export interface CompanyInfoProps {
  name: string;
  description: string;
  vacancies: VacancyWithCompanyName[];
}
