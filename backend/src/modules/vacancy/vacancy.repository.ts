import type { Pool } from 'pg';

import type { Vacancy } from '@/types/db.js';

import type { VacancyOptions } from './vacancy.types.js';

class VacancyRepository {
  constructor(private readonly pool: Pool) {}

  async create(dataForCreationVacancy: VacancyOptions): Promise<Vacancy> {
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
    const query = `
      SELECT
        vacancies.*,
        companies.name AS company_name
      FROM vacancies
      JOIN companies
        ON vacancies.company_id = companies.id
      ORDER BY vacancies.created_at DESC
      LIMIT $1
      OFFSET $2
    `;
    const { rows } = await this.pool.query(query, [limit, offset]);
    return rows;
  }

  async getById(vacancyId: string) {
    const query = `
      SELECT
        vacancies.*,
        companies.id AS company_id,
        companies.name AS company_name,
        companies.created_at AS company_created_at
      FROM vacancies
      JOIN companies
        ON vacancies.company_id = companies.id
      WHERE vacancies.id = $1
    `
    const { rows } = await this.pool.query(query, [vacancyId])
    return rows[0]
  }

  async getAllByUserId(userId: string): Promise<Vacancy[]> {
    const query = `
      SELECT
        vacancies.*,
        companies.name AS company_name
      FROM vacancies
      JOIN companies
        ON vacancies.company_id = companies.id
      WHERE vacancies.creator_id = $1
    `;
    const { rows } = await this.pool.query(query, [userId]);
    return rows;
  }

  async existsByOptions(options: VacancyOptions): Promise<boolean> {
    const query = `
        SELECT EXISTS (
            SELECT 1
            FROM vacancies
            WHERE title = $1
              AND salary = $2
              AND location = $3
              AND description = $4
              AND company_id = $5
              AND creator_id = $6
        )
    `;
    const { rows } = await this.pool.query(query, [...Object.values(options)]);
    return rows[0].exists;
  }
}

export default VacancyRepository;
