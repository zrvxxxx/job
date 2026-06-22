import { Pool } from 'pg';

import type { UserRegisterData } from './dto/user-register.dto.js';
import type { User } from './user.entity.js';

class UserRepository {
  constructor(private readonly pool: Pool) {}

  async create({ name, email, password }: UserRegisterData): Promise<User> {
    const query = 'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *';
    const { rows } = await this.pool.query(query, [name, email, password]);
    return rows[0];
  }

  async getByIdentifier(identifier: string) {
    const query = 'SELECT id, name, password FROM users WHERE name = $1 OR email = $1';
    const { rows } = await this.pool.query(query, [identifier]);
    return rows[0];
  }

  async existsByEmailOrUsername({
    name,
    email,
  }: {
    name: string;
    email: string;
  }): Promise<boolean> {
    const query = 'SELECT EXISTS (SELECT 1 FROM users WHERE name = $1 OR email = $2)';
    const { rows } = await this.pool.query(query, [name, email]);
    return rows[0].exists;
  }
}

export default UserRepository;
