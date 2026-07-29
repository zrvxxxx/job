import type { Pool } from 'pg';

import type { Vacancy } from '@/types/db.js';

import type { CreateVacancy } from './dto/vacancy-create.dto.js';

class VacancyRepository {
  constructor(private readonly pool: Pool) {}

  async create(dataForCreationVacancy: CreateVacancy): Promise<Vacancy> {
    const query = `
      INSERT INTO vacancies
        (title, salary, location, description, company_id)
      VALUES
        ($1, $2, $3, $4, $5)
      RETURNING *;
    `;
    const { rows } = await this.pool.query(query, [...Object.values(dataForCreationVacancy)]);
    return rows[0];
  }

  async get({ limit = 20, offset = 0 } = {}): Promise<(Vacancy & { company_name: string })[]> {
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
    `;
    const { rows } = await this.pool.query(query, [vacancyId]);
    return rows[0];
  }

  async getAllByUserId(userId: string) {
    const query = `
      SELECT
        vacancies.*,
        companies.name AS company_name
      FROM vacancies
      JOIN companies
        ON vacancies.company_id = companies.id
      WHERE companies.owner_user_id = $1
    `;
    const { rows } = await this.pool.query(query, [userId]);
    return rows;
  }

  async existsByOptions(options: CreateVacancy): Promise<boolean> {
    const query = `
        SELECT EXISTS (
            SELECT 1
            FROM vacancies
            WHERE title = $1
              AND salary = $2
              AND location = $3
              AND description = $4
              AND company_id = $5
        )
    `;
    const { rows } = await this.pool.query(query, [...Object.values(options)]);
    return rows[0].exists;
  }

  async existsByIdAndUserId(vacancyId: string, userId: string) {
    const query = `
      SELECT EXISTS (
        SELECT 1
        FROM vacancies v
        JOIN companies c
          ON v.company_id = c.id
        WHERE v.id = $1 AND c.owner_user_id = $2
      )
    `;
    const { rows } = await this.pool.query(query, [vacancyId, userId]);
    return rows[0].exists;
  }

  async delete(vacancyId: string) {
    const query = 'DELETE FROM vacancies WHERE id = $1 RETURNING *';
    const { rows } = await this.pool.query(query, [vacancyId]);
    return rows[0];
  }
}

export default VacancyRepository;
