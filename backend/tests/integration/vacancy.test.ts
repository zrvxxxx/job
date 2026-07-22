import request from 'supertest';
import { describe, it } from 'vitest';

import app from '@/app.js';
import generateAccessToken from '@/config/jwt.js';
import pool from '@/config/postgres.js';

import db from '../helpers/db.js';

describe('Vacancy', () => {
  beforeEach(async () => {
    await pool.query('TRUNCATE TABLE users, companies, vacancies RESTART IDENTITY CASCADE');
    await db.createOneHundredVacancies()
  });

  it('Проверка что сервер отдаёт корректные данные при корректном запросе', async () => {
    const response = await request(app).get('/vacancies').query({ limit: 40, offset: 20 });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.vacancies.length).toBe(40);
  });

  it('Проверка что сервер отдаёт корректные результаты при пустом запросе', async () => {
    const response = await request(app).get('/vacancies').query({});

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.vacancies.length).toBe(20);
  });

  it('Проверка что сервер отдаёт корректные результаты при запросе только с одним параметром', async () => {
    const response = await request(app).get('/vacancies').query({ limit: 30 });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.vacancies.length).toBe(30);
  });

  it('Проверка что сервер отдаёт ошибку при буквах в параметрах', async () => {
    const response = await request(app).get('/vacancies').query({ limit: 'asd', offset: 'asd' });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });

  it('Проверка что сервер отдаёт ошибку при бесконечном значении в параметрах', async () => {
    const response = await request(app).get('/vacancies').query({ limit: Infinity, offset: 9 });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });

  it('Проверка что при корректных данных вакансия создаётся', async () => {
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

    const registerCompanyResponse = await request(app)
      .post('/companies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'bobik',
      });

    const createVacancyResponse = await request(app)
      .post('/vacancies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Frontend Developer',
        salary: '3000',
        location: 'Riga',
        description: 'React developer',
        companyId: registerCompanyResponse.body.data.company.id,
      });

    expect(createVacancyResponse.status).toBe(201)
    expect(createVacancyResponse.body.success).toBe(true)
    expect(createVacancyResponse.body.data.vacancy.title).toBe('Frontend Developer')
    expect(createVacancyResponse.body.data.vacancy.salary).toBe('3000')
    expect(createVacancyResponse.body.data.vacancy.location).toBe('Riga')
    expect(createVacancyResponse.body.data.vacancy.description).toBe('React developer')
    expect(createVacancyResponse.body.data.vacancy.company_id).toBe(registerCompanyResponse.body.data.company.id)
    expect(createVacancyResponse.body.data.vacancy.creator_id).toBe(user.id)
  })
  
  it('Проверка что при попытке создать существующую вакансию возвращается корректная ошибка', async () => {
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

    const registerCompanyResponse = await request(app)
      .post('/companies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'bobik',
      });

    const createVacancyResponseFirst = await request(app)
      .post('/vacancies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Frontend Developer',
        salary: '3000',
        location: 'Riga',
        description: 'React developer',
        companyId: registerCompanyResponse.body.data.company.id,
      });

    expect(createVacancyResponseFirst.status).toBe(201)
    expect(createVacancyResponseFirst.body.success).toBe(true)
    
    const createVacancyResponseSecond = await request(app)
      .post('/vacancies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Frontend Developer',
        salary: '3000',
        location: 'Riga',
        description: 'React developer',
        companyId: registerCompanyResponse.body.data.company.id,
      });
    
    expect(createVacancyResponseSecond.status).toBe(409)
    expect(createVacancyResponseSecond.body.success).toBe(false)
  })
  
  it('Проверка что при отсутствии токена вакансия не создаётся', async () => {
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

    const registerCompanyResponse = await request(app)
      .post('/companies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'bobik',
      });

    const createVacancyResponse = await request(app)
      .post('/vacancies')
      .send({
        title: 'Frontend Developer',
        salary: '3000',
        location: 'Riga',
        description: 'React developer',
        companyId: registerCompanyResponse.body.data.company.id,
      });

    expect(createVacancyResponse.status).toBe(401)
    expect(createVacancyResponse.body.success).toBe(false)
  })
  
  it('Проверка что при неккоректных данных вакансия не создаётся', async () => {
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

    const createVacancyResponse = await request(app)
      .post('/vacancies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: '',
        salary: '32',
        location: '',
        description: '',
        companyId: '123',
      });

    expect(createVacancyResponse.status).toBe(400)
    expect(createVacancyResponse.body.success).toBe(false)
  })
  
  it('Проверка что при корректных данных пользователь получает все созданные им вакансии', async () => {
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

    const registerCompanyResponse = await request(app)
      .post('/companies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'bobik',
      });

    await request(app)
      .post('/vacancies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Frontend Developer',
        salary: '3000',
        location: 'Riga',
        description: 'React developer',
        companyId: registerCompanyResponse.body.data.company.id,
      });

    const getMyVacanciesResponse = await request(app)
      .get('/vacancies/my')
      .set('Authorization', `Bearer ${token}`)

    expect(getMyVacanciesResponse.status).toBe(200)
    expect(getMyVacanciesResponse.body.success).toBe(true)
    expect(getMyVacanciesResponse.body.data.vacancies.length).toBe(1)
  })
  
  it('Проверка что при неккоректных данных возвращается ошибка', async () => {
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

    const registerCompanyResponse = await request(app)
      .post('/companies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'bobik',
      });

    await request(app)
      .post('/vacancies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Frontend Developer',
        salary: '3000',
        location: 'Riga',
        description: 'React developer',
        companyId: registerCompanyResponse.body.data.company.id,
      });

    const getMyVacanciesResponse = await request(app)
      .get('/vacancies/my')

    expect(getMyVacanciesResponse.status).toBe(401)
    expect(getMyVacanciesResponse.body.success).toBe(false)
  })
});
