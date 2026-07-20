export type Vacancy = {
  id: string;
  title: string;
  company: string;
  salary: string;
  location: string;
  description?: string;
  created_at?: string;
};

export type VacancyWithCompanyName = {
  id: string;
  title: string;
  company: string;
  salary: string;
  location: string;
  description?: string;
  created_at?: string;
  company_name: string;
};