const vacancyAPI = {
  async get({ limit = 20, offset = 0 }) {
    const response = await fetch(`/api/vacancies?limit=${limit}&offset=${offset}`);
    return await response.json();
  },
};

export default vacancyAPI;
