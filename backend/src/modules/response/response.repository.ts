import type { Pool } from 'pg';

class ResponseRepository {
  constructor(private readonly pool: Pool) {}

  async create(userId: string, vacancyId: string) {
    const query = 'INSERT INTO responses (user_id, vacancy_id) VALUES ($1, $2) RETURNING *';
    const { rows } = await this.pool.query(query, [userId, vacancyId]);
    return rows[0];
  }

  async existsByUserIdAndVacancyId(userId: string, vacancyId: string) {
    const query = 'SELECT EXISTS (SELECT 1 FROM responses WHERE user_id = $1 AND vacancy_id = $2)';
    const { rows } = await this.pool.query(query, [userId, vacancyId]);
    return rows[0].exists;
  }

  async getByOptionsAndUserId({ limit = 20, offset = 0 } = {}, userId: string) {
    const query = `
      SELECT
        r.created_at AS response_created_at,
        v.title AS vacancy_title,
        v.location AS vacancy_location,
        c.name AS company_name,
        u.name AS user_name,
        u.email AS user_email
      FROM responses r
      JOIN users u
        ON u.id = r.user_id
      JOIN vacancies v
        ON v.id = r.vacancy_id
      JOIN companies c
        ON v.company_id = c.id
      WHERE c.owner_user_id = $1
      ORDER BY r.created_at DESC
      LIMIT $2
      OFFSET $3
    `;
    const { rows } = await this.pool.query(query, [userId, limit, offset]);
    return rows;
  }
}

export default ResponseRepository;
