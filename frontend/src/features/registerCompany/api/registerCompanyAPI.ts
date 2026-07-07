import tokenStorage from '@/shared/lib/tokenStorage';
import type { CompanyRegister } from '../model/types';

const registerCompanyAPI = {
  async register(registerData: CompanyRegister) {
    const response = await fetch('/api/companies', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${tokenStorage.get()}`
      },
      body: JSON.stringify(registerData),
    });
    return await response.json();
  },
};

export default registerCompanyAPI;
