import request from 'supertest';
import { describe, expect, it, beforeEach } from 'vitest';

import app from '@/app.js';
import generateAccessToken from '@/config/jwt.js';
import pool from '@/config/postgres.js';

import db from '../helpers/db.js';

describe('Companies', () => {
  beforeEach(async () => {
    await db.reset()
  });

  it('Проверка что создание компании возвращает корректный ответ', async () => {
    const { rows } = await pool.query(
      `
      INSERT INTO users (name, email, password)
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      ['oleg', 'oleg@gmail.com', 'hashedPassword'],
    );

    const user = rows[0];

    const token = await generateAccessToken({
      userId: user.id,
      username: user.name,
    });

    const response = await request(app)
      .post('/companies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'bobik',
        description: 'asdfsdfdf'
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.name).toBe('bobik');
    expect(response.body.data.owner_user_id).toBe(user.id);
  });

  it('Проверка что компания сохраняется в базе данных', async () => {
    const { rows } = await pool.query(
      `
      INSERT INTO users (name, email, password)
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      ['oleg', 'oleg@gmail.com', 'hashedPassword'],
    );

    const user = rows[0];

    const token = await generateAccessToken({
      userId: user.id,
      username: user.name,
    });

    await request(app).post('/companies').set('Authorization', `Bearer ${token}`).send({
      name: 'bobik',
      description: 'asdfsdfdf'
    });

    const companyResult = await pool.query('SELECT * FROM companies');

    expect(companyResult.rows).toHaveLength(1);
    expect(companyResult.rows[0].name).toBe('bobik');
    expect(companyResult.rows[0].owner_user_id).toBe(user.id);
  });

  it('Проверка что при отсутствии токена сервер возвращает ошибку', async () => {
    const response = await request(app).post('/companies').send({
      name: 'bobik',
    });

    expect(response.status).toBe(401);
    expect(response.body).toEqual({
      success: false,
      message: 'Токен отсутствует',
    });
  });

  it('Проверка что при некорректном токене сервер возвращает ошибку', async () => {
    const response = await request(app)
      .post('/companies')
      .set('Authorization', 'Bearer invalid-token')
      .send({
        name: 'bobik',
        description: 'asdfsdfdf'
      });

    expect(response.status).toBe(500);
    expect(response.body.success).toBe(false);
  });

  it('Проверка что DTO валидирует название компании', async () => {
    const { rows } = await pool.query(
      `
      INSERT INTO users (name, email, password)
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      ['oleg', 'oleg@gmail.com', 'hashedPassword'],
    );

    const user = rows[0];

    const token = await generateAccessToken({
      userId: user.id,
      username: user.name,
    });

    const response = await request(app)
      .post('/companies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'A',
        description: 'asdfsdfdf'
      });

    expect(response.status).toBe(400);
  });
  
  it('Проверка что при корректных данных пользователь получает все созданные им компании', async () => {
    const { rows } = await pool.query(
      `
      INSERT INTO users (name, email, password)
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      ['oleg', 'oleg@gmail.com', 'hashedPassword'],
    );

    const user = rows[0];

    const token = await generateAccessToken({
      userId: user.id,
      username: user.name,
    });

    await request(app)
      .post('/companies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'bobik',
        description: 'asdfsdfdf'
      });

    const getMyCompaniesResponse = await request(app)
      .get('/companies/my')
      .set('Authorization', `Bearer ${token}`)

    expect(getMyCompaniesResponse.status).toBe(200)
    expect(getMyCompaniesResponse.body.success).toBe(true)
    expect(getMyCompaniesResponse.body.data.length).toBe(1)
  })
  
  it('Проверка что при некорректных данных пользователь получает ошибку', async () => {
    const { rows } = await pool.query(
      `
      INSERT INTO users (name, email, password)
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      ['oleg', 'oleg@gmail.com', 'hashedPassword'],
    );

    const user = rows[0];

    const token = await generateAccessToken({
      userId: user.id,
      username: user.name,
    });

    await request(app)
      .post('/companies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'bobik',
      });

    const getMyCompaniesResponse = await request(app)
      .get('/companies/my')

    expect(getMyCompaniesResponse.status).toBe(401)
    expect(getMyCompaniesResponse.body.success).toBe(false)
  })
});
