import apiClient from "@/shared/api/apiClient";

const responseAPI = {
  async create(vacancyId: string, token: string) {
    const response = await apiClient('/responses', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        id: vacancyId,
      }),
    });
    return await response.json();
  },

  async get({ limit = 20, offset = 0 }, token: string | null) {
    const response = await apiClient(`/responses/my?limit=${limit}&offset=${offset}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    return await response.json();
  },
};

export default responseAPI;
