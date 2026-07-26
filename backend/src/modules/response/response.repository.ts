import type { Pool } from "pg";

class ResponseRepository {
  constructor(private readonly pool: Pool) {}

  async create(userId: string, vacancyId: string) {
    const query = 'INSERT INTO responses (user_id, vacancy_id) VALUES ($1, $2) RETURNING *'
    const { rows } = await this.pool.query(query, [userId, vacancyId])
    return rows[0]
  }
}

export default ResponseRepository