const companyAPI = {
  async getMy(token: string) {
    const response = await fetch('/api/companies/my', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return await response.json();
  },
};

export default companyAPI;
