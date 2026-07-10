import type { Pool } from 'pg';

import type { Vacancy } from '@/types/db.js';

class VacancyRepository {
  constructor(private readonly pool: Pool) {}

  async get({ limit = 20, offset = 0 } = {}): Promise<Vacancy[]> {
    const query = 'SELECT * FROM vacancies ORDER BY created_at DESC LIMIT $1 OFFSET $2';
    const { rows } = await this.pool.query(query, [limit, offset]);
    return rows;
  }

  async getAllByUserId(userId: string): Promise<Vacancy[]> {
    const query = 'SELECT * FROM companies WHERE owner_user_id = $1'
    const { rows } = await this.pool.query(query, [userId])
    return rows
  }
}

export default VacancyRepository;
