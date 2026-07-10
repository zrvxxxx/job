const companyAPI = {
  async getAllMy(token: string) {
    const response = await fetch('/api/company/all-my', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    return await response.json()
  },
}

export default companyAPI