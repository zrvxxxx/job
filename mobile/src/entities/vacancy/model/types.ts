export type VacancyWithCompanyName = {
  id: string;
  title: string;
  salary: string;
  location: string;
  description?: string;
  createdAt?: string;
  companyName: string;
};

export type VacancyCardProps = { children?: React.ReactNode; vacancy: VacancyWithCompanyName };
