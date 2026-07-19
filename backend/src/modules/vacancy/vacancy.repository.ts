import type { Pool } from 'pg';

import type { Vacancy } from '@/types/db.js';

import type { VacancyCreationPayload } from './vacancy.types.js';

class VacancyRepository {
  constructor(private readonly pool: Pool) {}

  async create(dataForCreationVacancy: VacancyCreationPayload): Promise<Vacancy> {
    const query = `
      INSERT INTO vacancies 
        (title, salary, location, description, company_id, creator_id) 
      VALUES 
        ($1, $2, $3, $4, $5, $6) 
      RETURNING *;
    `;
    const { rows } = await this.pool.query(query, [...Object.values(dataForCreationVacancy)]);
    return rows[0];
  }

  async get({ limit = 20, offset = 0 } = {}): Promise<Vacancy[]> {
    const query = 'SELECT * FROM vacancies ORDER BY created_at DESC LIMIT $1 OFFSET $2';
    const { rows } = await this.pool.query(query, [limit, offset]);
    return rows;
  }

  async getAllByUserId(userId: string): Promise<Vacancy[]> {
    const query = 'SELECT * FROM vacancies WHERE creator_id = $1';
    const { rows } = await this.pool.query(query, [userId]);
    return rows;
  }
}

export default VacancyRepository;
