import { Pool } from 'pg';

class UserRepository {
  constructor(private readonly pool: Pool) {}
}

export default UserRepository;
