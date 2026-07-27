import pool from '@/config/postgres.js';

const db = {
  async reset() {
      await pool.query(`TRUNCATE TABLE users, vacancies, companies, responses RESTART IDENTITY CASCADE`);
  },
  
  async createUser() {
    const { rows } = await pool.query(`
      INSERT INTO users (
        name,
        email,
        password
      )
      VALUES (
        'test-user',
        'test@example.com',
        'hashed-password'
      )
      RETURNING *;
    `);

    return rows[0];
  },

  async createCompany() {
    const user = await this.createUser();

    const { rows } = await pool.query(
      `
      INSERT INTO companies (
        name,
        description,
        owner_user_id
      )
      VALUES (
        'Test Company',
        'description',
        $1
      )
      RETURNING *;
    `,
      [user.id],
    );

    return {
      user,
      company: rows[0],
    };
  },

  async createOneHundredVacancies() {
    const { user, company } = await this.createCompany()
    
    await pool.query(`
      INSERT INTO vacancies (
        title,
        salary,
        location,
        description,
        company_id
      )
      SELECT
        'Frontend Developer #' || gs,
        (3000 + gs * 10)::text || '$',
        'Stockholm',
        'Описание вакансии №' || gs,
        $1
      FROM generate_series(1, 100) AS gs;
    `, [company.id],
    );

    return {
      user,
      company
    }
  },
};

export default db;
