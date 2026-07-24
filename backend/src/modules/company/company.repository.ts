import type { Pool } from 'pg';

import type { Company } from '@/types/db.js';

import type { CreateCompanyData } from './company.types.js';

class CompanyRepository {
  constructor(private readonly pool: Pool) {}

  async create({ name, description, ownerUserId }: CreateCompanyData): Promise<Company> {
    const query = 'INSERT INTO companies (name, description, owner_user_id) VALUES ($1, $2, $3) RETURNING *';
    const { rows } = await this.pool.query(query, [name, description, ownerUserId]);
    return rows[0];
  }

  async get(companyId: string): Promise<Company> {
    const query = 'SELECT * FROM companies WHERE id = $1'
    const { rows } = await this.pool.query(query, [companyId])
    return rows[0]
  }

  async getAllByUserId(userId: string): Promise<Company[]> {
    const query = 'SELECT * FROM companies WHERE owner_user_id = $1';
    const { rows } = await this.pool.query(query, [userId]);
    return rows;
  }
}

export default CompanyRepository;
