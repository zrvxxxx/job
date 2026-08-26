import { Pool } from 'pg';

import type { User } from '@/types/db.js';

import type { UserRegister } from './dto/user-register.dto.js';

class UserRepository {
  constructor(private readonly pool: Pool) {}

  async create({ name, email, password }: UserRegister): Promise<User> {
    const query = 'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *';
    const { rows } = await this.pool.query(query, [name, email, password]);
    return rows[0];
  }

  async getByIdentifier(identifier: string) {
    const query = 'SELECT id, name, password FROM users WHERE name = $1 OR email = $1';
    const { rows } = await this.pool.query(query, [identifier]);
    return rows[0];
  }

  async getByVacancyId(id: string) {
    const query = `
      SELECT
        u.id,
        u.name,
        u.email,
        u.created_at
      FROM vacancies v
      JOIN companies c
        ON v.company_id = c.id
      JOIN users u
        ON c.owner_user_id = u.id
      WHERE v.id = $1
      LIMIT 1
    `;
    const { rows } = await this.pool.query(query, [id]);
    return rows[0];
  }

  async existsByEmailOrUsername(name = '', email = ''): Promise<boolean> {
    const query = 'SELECT EXISTS (SELECT 1 FROM users WHERE name = $1 OR email = $2)';
    const { rows } = await this.pool.query(query, [name, email]);
    return rows[0].exists;
  }
}

export default UserRepository;
