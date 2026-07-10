const vacancyAPI = {
  async getAllMy(token: string) {
    const response = await fetch('/api/vacancies/all-my', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    return await response.json()
  },

  async get({ limit = 20, offset = 0 }) {
    const response = await fetch(`/api/vacancies?limit=${limit}&offset=${offset}`);
    return await response.json();
  },
};

export default vacancyAPI;
