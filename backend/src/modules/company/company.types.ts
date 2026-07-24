export interface CreateCompanyData {
  name: string;
  description: string;
  ownerUserId: string;
}

export interface GetRequest {
  id?: string
}