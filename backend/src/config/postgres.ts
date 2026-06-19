import { Pool } from 'pg';

import env from './env.js';

const pool = new Pool({
  user: env.POSTGRES_USER,
  database: env.POSTGRES_NAME,
  password: env.POSTGRES_PASSWORD,
  host: env.POSTGRES_HOST,
  port: Number(env.POSTGRES_PORT),
});

export default pool;
