export interface CreateCompanyData {
  name: string;
  description: string;
  ownerUserId: string;
}

export interface GetRequest {
  id?: string;
}

export interface CompanyWithVacancies {
  company_id: string;
  company_name: string;
  company_description: string;
  company_created_at: string;
  vacancy_id: string;
  vacancy_title: string;
  vacancy_salary: string;
  vacancy_location: string;
}

export type GetWithVacancies = CompanyWithVacancies[];
