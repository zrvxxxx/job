import type { CompanyRegister } from "@/features/registerCompany/model/types";

const companyAPI = {
  async register(registerData: CompanyRegister, token: string) {
    const response = await fetch('/api/companies', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(registerData),
    });
    return await response.json();
  },
  
  async getMy(token: string) {
    const response = await fetch('/api/companies/my', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return await response.json();
  },
};

export default companyAPI;
