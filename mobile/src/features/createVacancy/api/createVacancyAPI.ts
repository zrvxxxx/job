import apiClient from '@/shared/api/apiClient';

import type { VacancyCreateForm } from '../model/VacancyCreateFormSchema';

const createVacancyAPI = {
  async create(createData: VacancyCreateForm, token: string) {
    const response = await apiClient('/vacancies', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(createData),
    });
    return await response.json();
  },
};

export default createVacancyAPI;
