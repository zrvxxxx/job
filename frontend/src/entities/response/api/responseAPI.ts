const responseAPI = {
  async create(vacancyId: string, token: string) {
    const response = await fetch('/api/responses', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        id: vacancyId
      })
    })
    return await response.json()
  }
}

export default responseAPI