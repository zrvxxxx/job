import type { Company } from '@/entities/company/model/types';

export interface VacancyInfoProps {
  id: string;
  title: string;
  salary: string;
  location: string;
  description: string;
  created_at: string;
  company: Company;
}
