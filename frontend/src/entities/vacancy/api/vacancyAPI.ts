const vacancyAPI = {
  async getMy(token: string | null) {
    const response = await fetch('/api/vacancies/my', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return await response.json();
  },

  async get({ limit = 20, offset = 0 }) {
    const response = await fetch(`/api/vacancies?limit=${limit}&offset=${offset}`);
    return await response.json();
  },

  async getWithCompany(vacancyId: string | undefined) {
    const response = await fetch(`/api/vacancies/${vacancyId}`);
    return await response.json();
  },

  async delete(vacancyId: string | undefined, token: string) {
    const response = await fetch(`/api/vacancies/${vacancyId}`, {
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
