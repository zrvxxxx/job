import pool from '../../../backend/src/config/postgres';

export async function resetDb() {
    await pool.query(`
        TRUNCATE TABLE users
        RESTART IDENTITY CASCADE
    `);
}