import type { Pool } from 'pg';

import type { Vacancy } from '@/types/db.types.js';

class VacancyRepository {
  constructor(private readonly pool: Pool) {}

  async get({ limit = 20, offset = 0 } = {}) {
    const query = 'SELECT * FROM vacancies ORDER BY created_at DESC LIMIT $1 OFFSET $2';
    const { rows } = await this.pool.query(query, [limit, offset]);
    return rows as Vacancy[];
  }
}

export default VacancyRepository;
