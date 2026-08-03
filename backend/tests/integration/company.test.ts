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

    expect(response.status).toBe(401);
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
  
  it('Проверка что по id возвращается компания с вакансиями', async () => {
    const { user } = await db.createOneHundredVacancies();
  
    const token = await generateAccessToken({
      userId: user.id,
      username: user.name,
    });
  
    const companyResponse = await request(app)
      .post('/companies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'OpenAI',
        description: 'AI company',
      });
  
    await request(app)
      .post('/vacancies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Frontend Developer',
        salary: '3000',
        location: 'Remote',
        description: 'React Developer',
        companyId: companyResponse.body.data.id,
      });
  
    const response = await request(app).get(
      `/companies/${companyResponse.body.data.id}`,
    );
  
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  
    expect(response.body.data.id).toBe(companyResponse.body.data.id);
    expect(response.body.data.name).toBe('OpenAI');
    expect(response.body.data.vacancies.length).toBe(1);
  });

  it('Проверка что компания без вакансий возвращает пустой массив вакансий', async () => {
    const { rows } = await pool.query(
      `
      INSERT INTO users (name, email, password)
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      ['oleg', 'oleg@gmail.com', 'password'],
    );
  
    const token = await generateAccessToken({
      userId: rows[0].id,
      username: rows[0].name,
    });
  
    const companyResponse = await request(app)
      .post('/companies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'OpenAI',
        description: 'AI company',
      });
  
    const response = await request(app).get(
      `/companies/${companyResponse.body.data.id}`,
    );
  
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.vacancies).toEqual([]);
  });

  it('Проверка что невалидный id компании возвращает ошибку', async () => {
    const response = await request(app).get('/companies/asd');
  
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });

  it('Проверка что владелец может удалить свою компанию', async () => {
    const { rows } = await pool.query(
      `
      INSERT INTO users (name, email, password)
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      ['oleg', 'oleg@gmail.com', 'password'],
    );
  
    const token = await generateAccessToken({
      userId: rows[0].id,
      username: rows[0].name,
    });
  
    const companyResponse = await request(app)
      .post('/companies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'OpenAI',
        description: 'AI company',
      });
  
    const deleteResponse = await request(app)
      .delete(`/companies/${companyResponse.body.data.id}`)
      .set('Authorization', `Bearer ${token}`);
  
    expect(deleteResponse.status).toBe(200);
    expect(deleteResponse.body.success).toBe(true);
  
    const { rows: companies } = await pool.query(
      'SELECT * FROM companies WHERE id = $1',
      [companyResponse.body.data.id],
    );
  
    expect(companies.length).toBe(0);
  });

  it('Проверка что без токена удалить компанию нельзя', async () => {
    const response = await request(app).delete(
      '/companies/11111111-1111-1111-1111-111111111111',
    );
  
    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });

  it('Проверка что пользователь не может удалить чужую компанию', async () => {
    const { rows: firstUserRows } = await pool.query(
      `
      INSERT INTO users (name, email, password)
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      ['user1', 'user1@gmail.com', 'password'],
    );
  
    const { rows: secondUserRows } = await pool.query(
      `
      INSERT INTO users (name, email, password)
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      ['user2', 'user2@gmail.com', 'password'],
    );
  
    const firstToken = await generateAccessToken({
      userId: firstUserRows[0].id,
      username: firstUserRows[0].name,
    });
  
    const secondToken = await generateAccessToken({
      userId: secondUserRows[0].id,
      username: secondUserRows[0].name,
    });
  
    const companyResponse = await request(app)
      .post('/companies')
      .set('Authorization', `Bearer ${firstToken}`)
      .send({
        name: 'OpenAI',
        description: 'AI company',
      });
  
    const deleteResponse = await request(app)
      .delete(`/companies/${companyResponse.body.data.id}`)
      .set('Authorization', `Bearer ${secondToken}`);
  
    expect(deleteResponse.status).toBe(403);
    expect(deleteResponse.body.success).toBe(false);
  });

  it('Проверка что при удалении невалидный id возвращает ошибку', async () => {
    const { rows } = await pool.query(
      `
      INSERT INTO users (name, email, password)
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      ['oleg', 'oleg@gmail.com', 'password'],
    );
  
    const token = await generateAccessToken({
      userId: rows[0].id,
      username: rows[0].name,
    });
  
    const response = await request(app)
      .delete('/companies/asd')
      .set('Authorization', `Bearer ${token}`);
  
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });
});
