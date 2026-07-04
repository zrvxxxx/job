import type { Pool } from 'pg';

import type { Company } from '@/types/db.js';

import type { CompanyRegister } from './dto/company-register.dto.js';

class CompanyRepository {
  constructor(private readonly pool: Pool) {}

  async create({ name, email, password }: CompanyRegister): Promise<Company> {
    const query = 'INSERT INTO companies (name, email, password) VALUES ($1, $2, $3) RETURNING *';
    const { rows } = await this.pool.query(query, [name, email, password]);
    return rows[0];
  }

  async existsByEmail(email: string): Promise<boolean> {
    const query = 'SELECT EXISTS(SELECT 1 FROM companies WHERE email = $1)'
    const { rows } = await this.pool.query(query, [email])
    return rows[0].exists
  }
}

export default CompanyRepository;
