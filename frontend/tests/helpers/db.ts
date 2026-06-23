import pool from '../../../backend/src/config/postgres';

const db = {
    async reset() {
        await pool.query(`TRUNCATE TABLE users RESTART IDENTITY CASCADE`);
    },
}

export default db