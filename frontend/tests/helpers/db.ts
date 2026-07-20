import pool from '../../../backend/src/config/postgres';

const db = {
    async reset() {
        await pool.query(`TRUNCATE TABLE users, vacancies, companies RESTART IDENTITY CASCADE`);
    },
}

export default db