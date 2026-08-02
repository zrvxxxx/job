import type { Pool } from 'pg';

import type { Company } from '@/types/db.js';

import type { CreateCompanyData, GetWithVacancies } from './company.types.js';

class CompanyRepository {
  constructor(private readonly pool: Pool) {}

  async create({ name, description, ownerUserId }: CreateCompanyData): Promise<Company> {
    const query =
      'INSERT INTO companies (name, description, owner_user_id) VALUES ($1, $2, $3) RETURNING *';
    const { rows } = await this.pool.query(query, [name, description, ownerUserId]);
    return rows[0];
  }

  async getWithVacancies(companyId: string): Promise<GetWithVacancies> {
    const query = `
      SELECT
        c.id AS company_id,
        c.name AS company_name,
        c.description AS company_description,
        c.created_at AS company_created_at,
        v.id AS vacancy_id,
        v.title AS vacancy_title,
        v.salary AS vacancy_salary,
        v.location AS vacancy_location
      FROM companies c
      LEFT JOIN vacancies v
        ON c.id = v.company_id
      WHERE c.id = $1
    `;
    const { rows } = await this.pool.query(query, [companyId]);
    return rows;
  }

  async getAllByUserId(userId: string): Promise<Company[]> {
    const query = 'SELECT * FROM companies WHERE owner_user_id = $1';
    const { rows } = await this.pool.query(query, [userId]);
    return rows;
  }

  async existsByIdAndUserId(companyId: string, userId: string) {
    const query = `
      SELECT EXISTS (
        SELECT 1
        FROM companies
        WHERE id = $1 AND owner_user_id = $2
      )
    `;
    const { rows } = await this.pool.query(query, [companyId, userId]);
    return rows[0].exists;
  }

  async delete(companyId: string) {
    const query = 'DELETE FROM companies WHERE id = $1 RETURNING *';
    const { rows } = await this.pool.query(query, [companyId]);
    return rows[0];
  }
}

export default CompanyRepository;
