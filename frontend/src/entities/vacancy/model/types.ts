export type Vacancy = {
  id: string;
  title: string;
  company: string;
  salary: string;
  location: string;
  description?: string;
  createdAt?: string;
};

export type VacancyWithCompanyName = {
  id: string;
  title: string;
  salary: string;
  location: string;
  description?: string;
  createdAt?: string;
  companyName: string;
};
