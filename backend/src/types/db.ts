export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  created_at: string;
}

export interface Company {
  id: string;
  name: string;
  description: string;
  owner_user_id: string;
  created_at: string;
}

export type Vacancy = {
  id: string;
  title: string;
  company_id: string;
  salary: string;
  location: string;
  description: string;
  created_at: string;
};
