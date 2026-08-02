import request from 'supertest';
import { describe, it } from 'vitest';

import app from '@/app.js';
import generateAccessToken from '@/config/jwt.js';
import pool from '@/config/postgres.js';

import db from '../helpers/db.js';

describe('Vacancy', () => {
  beforeEach(async () => {
    await db.reset()
    await db.createOneHundredVacancies()
  });

  it('Проверка что сервер отдаёт корректные данные при корректном запросе', async () => {
    const response = await request(app).get('/vacancies').query({ limit: 40, offset: 20 });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.length).toBe(40);
  });

  it('Проверка что сервер отдаёт корректные результаты при пустом запросе', async () => {
    const response = await request(app).get('/vacancies').query({});

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.length).toBe(20);
  });

  it('Проверка что сервер отдаёт корректные результаты при запросе только с одним параметром', async () => {
    const response = await request(app).get('/vacancies').query({ limit: 30 });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.length).toBe(30);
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
        description: 'asdfsdfdf'
      });

    const createVacancyResponse = await request(app)
      .post('/vacancies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Frontend Developer',
        salary: '3000',
        location: 'Riga',
        description: 'React developer',
        companyId: registerCompanyResponse.body.data.id,
      });

    expect(createVacancyResponse.status).toBe(201)
    expect(createVacancyResponse.body.success).toBe(true)
    expect(createVacancyResponse.body.data.title).toBe('Frontend Developer')
    expect(createVacancyResponse.body.data.salary).toBe('3000')
    expect(createVacancyResponse.body.data.location).toBe('Riga')
    expect(createVacancyResponse.body.data.description).toBe('React developer')
    expect(createVacancyResponse.body.data.company_id).toBe(registerCompanyResponse.body.data.id)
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
        description: 'asdfsdfdf'
      });

    const createVacancyResponseFirst = await request(app)
      .post('/vacancies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Frontend Developer',
        salary: '3000',
        location: 'Riga',
        description: 'React developer',
        companyId: registerCompanyResponse.body.data.id,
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
        companyId: registerCompanyResponse.body.data.id,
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
        description: 'asdfsdfdf'
      });

    const createVacancyResponse = await request(app)
      .post('/vacancies')
      .send({
        title: 'Frontend Developer',
        salary: '3000',
        location: 'Riga',
        description: 'React developer',
        companyId: registerCompanyResponse.body.data.id,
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
        description: 'asdfsdfdf'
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
        description: 'asdfsdfdf'
      });

    await request(app)
      .post('/vacancies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Frontend Developer',
        salary: '3000',
        location: 'Riga',
        description: 'React developer',
        companyId: registerCompanyResponse.body.data.id,
      });

    const getMyVacanciesResponse = await request(app)
      .get('/vacancies/my')
      .set('Authorization', `Bearer ${token}`)

    expect(getMyVacanciesResponse.status).toBe(200)
    expect(getMyVacanciesResponse.body.success).toBe(true)
    expect(getMyVacanciesResponse.body.data.length).toBe(1)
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
        description: 'asdfsdfdf'
      });

    await request(app)
      .post('/vacancies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Frontend Developer',
        salary: '3000',
        location: 'Riga',
        description: 'React developer',
        companyId: registerCompanyResponse.body.data.id,
      });

    const getMyVacanciesResponse = await request(app)
      .get('/vacancies/my')

    expect(getMyVacanciesResponse.status).toBe(401)
    expect(getMyVacanciesResponse.body.success).toBe(false)
  })
  
  it('Проверка что по id возвращается вакансия вместе с компанией', async () => {
    const { rows: userRows } = await pool.query(
      `
      INSERT INTO users (name, email, password)
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      ['oleg', 'oleg@gmail.com', 'hashedPassword'],
    );
  
    const user = userRows[0];
  
    const token = await generateAccessToken({
      userId: user.id,
      username: user.name,
    });
  
    const companyResponse = await request(app)
      .post('/companies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'My Company',
        description: 'Description',
      });
  
    const vacancyResponse = await request(app)
      .post('/vacancies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Frontend Developer',
        salary: '3000',
        location: 'Riga',
        description: 'React developer',
        companyId: companyResponse.body.data.id,
      });
  
    const response = await request(app).get(
      `/vacancies/${vacancyResponse.body.data.id}`,
    );
  
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  
    expect(response.body.data.id).toBe(vacancyResponse.body.data.id);
    expect(response.body.data.company.id).toBe(companyResponse.body.data.id);
    expect(response.body.data.company.name).toBe('My Company');
  });

  it('Проверка что при невалидном id вакансии возвращается ошибка', async () => {
    const response = await request(app).get('/vacancies/asd');
  
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });
  
  it('Проверка что пользователь получает пустой массив если вакансий нет', async () => {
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
      .get('/vacancies/my')
      .set('Authorization', `Bearer ${token}`);
  
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toEqual([]);
  });
  
  it('Проверка что владелец может удалить свою вакансию', async () => {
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
  
    const companyResponse = await request(app)
      .post('/companies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'My Company',
        description: 'Description',
      });
  
    const vacancyResponse = await request(app)
      .post('/vacancies')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Frontend Developer',
        salary: '3000',
        location: 'Riga',
        description: 'React developer',
        companyId: companyResponse.body.data.id,
      });
  
    const deleteResponse = await request(app)
      .delete(`/vacancies/${vacancyResponse.body.data.id}`)
      .set('Authorization', `Bearer ${token}`);
  
    expect(deleteResponse.status).toBe(200);
    expect(deleteResponse.body.success).toBe(true);
  
    const { rows: vacancies } = await pool.query(
      'SELECT * FROM vacancies WHERE id = $1',
      [vacancyResponse.body.data.id],
    );
  
    expect(vacancies.length).toBe(0);
  });
  
  it('Проверка что без токена вакансию удалить нельзя', async () => {
    const response = await request(app).delete(
      '/vacancies/11111111-1111-1111-1111-111111111111',
    );
  
    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });

  it('Проверка что пользователь не может удалить чужую вакансию', async () => {
    const { rows: firstUserRows } = await pool.query(
      `
      INSERT INTO users (name, email, password)
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      ['user1', 'user1@gmail.com', 'hashedPassword'],
    );
  
    const { rows: secondUserRows } = await pool.query(
      `
      INSERT INTO users (name, email, password)
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      ['user2', 'user2@gmail.com', 'hashedPassword'],
    );
  
    const firstUser = firstUserRows[0];
    const secondUser = secondUserRows[0];
  
    const firstToken = await generateAccessToken({
      userId: firstUser.id,
      username: firstUser.name,
    });
  
    const secondToken = await generateAccessToken({
      userId: secondUser.id,
      username: secondUser.name,
    });
  
    const companyResponse = await request(app)
      .post('/companies')
      .set('Authorization', `Bearer ${firstToken}`)
      .send({
        name: 'Company',
        description: 'Description',
      });
  
    const vacancyResponse = await request(app)
      .post('/vacancies')
      .set('Authorization', `Bearer ${firstToken}`)
      .send({
        title: 'Frontend Developer',
        salary: '3000',
        location: 'Riga',
        description: 'React developer',
        companyId: companyResponse.body.data.id,
      });
  
    const deleteResponse = await request(app)
      .delete(`/vacancies/${vacancyResponse.body.data.id}`)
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
      ['oleg', 'oleg@gmail.com', 'hashedPassword'],
    );
  
    const token = await generateAccessToken({
      userId: rows[0].id,
      username: rows[0].name,
    });
  
    const response = await request(app)
      .delete('/vacancies/asd')
      .set('Authorization', `Bearer ${token}`);
  
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });
});
