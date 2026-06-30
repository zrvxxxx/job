const vacancyAPI = {
    async get({ pageParam = 0 }) {
        const response = await fetch(`/vacancies?limit=20&offset=${pageParam}`)
        return await response.json()
    }
}

export default vacancyAPI