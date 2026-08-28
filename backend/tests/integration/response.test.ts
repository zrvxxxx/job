import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';

import app from '@/app.js';
import generateAccessToken from '@/config/jwt.js';
import pool from '@/config/postgres.js';

import db from '../helpers/db.js';

vi.mock('@/infrastructure/kafka/producer.js', () => ({
  sendMessage: vi.fn()
}));

describe('Responses', () => {
  beforeEach(async () => {
    await db.reset();
  });

  it('Проверка что при создании отклика сервер отдаёт корректный ответ и статус', async () => {
    const { user, company } = await db.createOneHundredVacancies();

    const { rows } = await pool.query(
      'SELECT id FROM vacancies WHERE company_id = $1 LIMIT 1',
      [company.id],
    );

    const token = await generateAccessToken({
      userId: user.id,
      username: user.name,
    });

    const response = await request(app)
      .post('/responses')
      .set('Authorization', `Bearer ${token}`)
      .send({
        id: rows[0].id,
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
  });

  it('Проверка что при повторном отклике сервер отдаёт ошибку конфликта', async () => {
    const { user, company } = await db.createOneHundredVacancies();

    const { rows } = await pool.query(
      'SELECT id FROM vacancies WHERE company_id = $1 LIMIT 1',
      [company.id],
    );

    const token = await generateAccessToken({
      userId: user.id,
      username: user.name,
    });

    await pool.query(
      'INSERT INTO responses (user_id, vacancy_id) VALUES ($1, $2)',
      [user.id, rows[0].id],
    );

    const response = await request(app)
      .post('/responses')
      .set('Authorization', `Bearer ${token}`)
      .send({
        id: rows[0].id,
      });

    expect(response.status).toBe(409);
    expect(response.body).toEqual({
      success: false,
      message: 'такой отклик уже существует',
    });
  });
  
  it('Проверка что без токена нельзя создать отклик', async () => {
    const { company } = await db.createOneHundredVacancies();
  
    const { rows } = await pool.query(
      'SELECT id FROM vacancies WHERE company_id = $1 LIMIT 1',
      [company.id],
    );
  
    const response = await request(app)
      .post('/responses')
      .send({
        id: rows[0].id,
      });
  
    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });
  
  it('Проверка что невалидный id вакансии возвращает ошибку', async () => {
    const { user } = await db.createOneHundredVacancies();
  
    const token = await generateAccessToken({
      userId: user.id,
      username: user.name,
    });
  
    const response = await request(app)
      .post('/responses')
      .set('Authorization', `Bearer ${token}`)
      .send({
        id: 'asd',
      });
  
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });
  
  it('Проверка что работодатель получает список откликов', async () => {
    const { user, company } = await db.createOneHundredVacancies();
  
    const { rows: vacancyRows } = await pool.query(
      'SELECT id FROM vacancies WHERE company_id = $1 LIMIT 1',
      [company.id],
    );
  
    const { rows: candidateRows } = await pool.query(
      `
      INSERT INTO users (name, email, password)
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      ['candidate', 'candidate@gmail.com', 'password'],
    );
  
    await pool.query(
      `
      INSERT INTO responses (user_id, vacancy_id)
      VALUES ($1, $2)
      `,
      [candidateRows[0].id, vacancyRows[0].id],
    );
  
    const token = await generateAccessToken({
      userId: user.id,
      username: user.name,
    });
  
    const response = await request(app)
      .get('/responses/my')
      .set('Authorization', `Bearer ${token}`);
  
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.length).toBe(1);
  
    expect(response.body.data[0].user.name).toBe('candidate');
    expect(response.body.data[0].user.email).toBe('candidate@gmail.com');
  });
  
  it('Проверка что при отсутствии откликов возвращается пустой массив', async () => {
    const { user } = await db.createOneHundredVacancies();
  
    const token = await generateAccessToken({
      userId: user.id,
      username: user.name,
    });
  
    const response = await request(app)
      .get('/responses/my')
      .set('Authorization', `Bearer ${token}`);
  
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toEqual([]);
  });
  
  it('Проверка что без токена нельзя получить отклики', async () => {
    const response = await request(app).get('/responses/my');
  
    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });
});