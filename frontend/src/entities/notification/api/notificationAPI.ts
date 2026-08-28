const notificationAPI = {
  async getMine(token: string | null, { limit = 20, offset = 0 }) {
    const response = await fetch(`/api/notifications/my?limit=${limit}&offset=${offset}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    return await response.json();
  },
};

export default notificationAPI;
