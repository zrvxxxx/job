import tokenStorage from '@/shared/lib/tokenStorage';

import type { VacancyCreateForm } from '../model/VacancyCreateFormSchema';

const createVacancyAPI = {
  async create(createData: VacancyCreateForm) {
    const response = await fetch('/api/vacancies', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenStorage.get()}`,
      },
      body: JSON.stringify(createData),
    });
    return await response.json();
  },
};

export default createVacancyAPI;
