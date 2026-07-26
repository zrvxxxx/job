import type { Pool } from "pg";

class ResponseRepository {
  constructor(private readonly pool: Pool) {}

  async create(userId: string, vacancyId: string) {
    const query = 'INSERT INTO responses (user_id, vacancy_id) VALUES ($1, $2) RETURNING *'
    const { rows } = await this.pool.query(query, [userId, vacancyId])
    return rows[0]
  }

  async existsByUserIdAndVacancyId(userId: string, vacancyId: string) {
    const query = 'SELECT EXISTS (SELECT 1 FROM responses WHERE user_id = $1 AND vacancy_id = $2)';
    const { rows } = await this.pool.query(query, [userId, vacancyId])
    return rows[0].exists
  }
}

export default ResponseRepository