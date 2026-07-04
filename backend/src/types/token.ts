export interface UserOptions {
  type: 'user';
  data: {
    userId: string;
    username: string;
  };
  [key: string]: any; 
}

export interface CompanyOptions {
  type: 'company';
  data: {
    companyId: string;
    companyName: string;
  };
  [key: string]: any; 
}

export type AuthTokenPayload = UserOptions | CompanyOptions