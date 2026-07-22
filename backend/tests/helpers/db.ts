import pool from "@/config/postgres.js"

const db = {
  async createOneHundredVacancies() {
    await pool.query(`
      INSERT INTO vacancies (
          title,
          salary,
          location,
          description,
          company_id,
          creator_id
      )
      SELECT
          'Frontend Developer #' || gs,
          (3000 + gs * 10)::text || '$',
          'Stockholm',
          'Описание вакансии №' || gs,
          (SELECT id FROM companies LIMIT 1),
          (SELECT id FROM users LIMIT 1)
      FROM generate_series(1, 100) AS gs;
    `)
  }
}

export default db