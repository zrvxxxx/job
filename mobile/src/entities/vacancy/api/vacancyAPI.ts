import apiClient from '@/shared/api/apiClient';

const vacancyAPI = {
  async get({ limit = 20, offset = 0 }) {
    const response = await apiClient(`/vacancies?limit=${limit}&offset=${offset}`);
    return await response.json();
  },
};

export default vacancyAPI;
