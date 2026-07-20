import type { Pool } from 'pg';

import type { Company } from '@/types/db.js';

import type { CreateCompanyData } from './company.types.js';

class CompanyRepository {
  constructor(private readonly pool: Pool) {}

  async create({ name, ownerUserId }: CreateCompanyData): Promise<Company> {
    const query = 'INSERT INTO companies (name, owner_user_id) VALUES ($1, $2) RETURNING *';
    const { rows } = await this.pool.query(query, [name, ownerUserId]);
    return rows[0];
  }

  async getAllByUserId(userId: string): Promise<Company[]> {
    const query = 'SELECT * FROM companies WHERE owner_user_id = $1';
    const { rows } = await this.pool.query(query, [userId]);
    return rows;
  }
}

export default CompanyRepository;
