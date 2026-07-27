import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';

import app from '@/app.js';
import generateAccessToken from '@/config/jwt.js';
import pool from '@/config/postgres.js';

import db from '../helpers/db.js';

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
});