import type { CompanyRegister } from '../model/types';

const registerCompanyAPI = {
  async register(registerData: CompanyRegister) {
    const response = await fetch('/api/companies', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(registerData),
    });
    return await response.json();
  },
};

export default registerCompanyAPI;
