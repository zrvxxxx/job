import type { CompanyRegisterForm } from '@/features/registerCompany/model/CompanyRegisterFormSchema';
import apiClient from '@/shared/api/apiClient';

const companyAPI = {
  async register(registerData: CompanyRegisterForm, token: string) {
    const response = await apiClient('/companies', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(registerData),
    });
    return await response.json();
  },

  async get(companyId: string) {
    const response = await apiClient(`/companies/${companyId}`);
    return await response.json();
  },

  async getMy(token: string | null) {
    const response = await apiClient('/companies/my', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return await response.json();
  },

  async delete(companyId: string | undefined, token: string) {
    const response = await apiClient(`/companies/${companyId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    return await response.json();
  },
};

export default companyAPI;
