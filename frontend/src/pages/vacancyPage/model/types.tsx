import type { Company } from "@/entities/company/model/types";

export interface VacancyPageProps {
  title: string;
  salary: string;
  location: string;
  description: string;
  created_at: string;
  company: Company;
}
