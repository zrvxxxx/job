import apiClient from '@/shared/api/apiClient';

const vacancyAPI = {
  async get({ limit = 20, offset = 0 }) {
    const response = await apiClient(`/vacancies?limit=${limit}&offset=${offset}`);
    return await response.json();
  },

  async getMy(token: string | null) {
    const response = await apiClient('/vacancies/my', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return await response.json();
  },

  async getWithCompany(vacancyId: string | undefined) {
    const response = await apiClient(`/vacancies/${vacancyId}`);
    return await response.json();
  },

  async delete(vacancyId: string | undefined, token: string) {
    const response = await apiClient(`/vacancies/${vacancyId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    return await response.json();
  },
};

export default vacancyAPI;
