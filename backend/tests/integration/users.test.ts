import request from 'supertest'
import { describe, it } from "vitest";

import app from '@/app.js'
import pool from '@/config/postgres.js';

describe('Users', () => {
    beforeEach(async () => {
        await pool.query('TRUNCATE TABLE users RESTART IDENTITY CASCADE');
    });

    it('Проверка что при создании пользователя сервер отдаёт корректный ответ и статус', async () => {
        const response = await request(app)
            .post('/user')
            .send({
                name: 'oleg',
                email: 'oleg@gmail.com',
                password: 'asga1412Afa!14',
            })

        expect(response.status).toBe(201)
        expect(response.body).toEqual({
            success: true,
        })
    })

    it('Проверка что сервер отдаст корректный ответ при попытке зарегистрироваться с уже существующими в базе данными пользователя', async () => {
        await pool.query(
            'INSERT INTO users (name, email, password) VALUES ($1, $2, $3)', 
            ['oleg', 'oleg@gmail.com', 'asga1412Afa!14'])

        const response = await request(app)
            .post('/user')
            .send({
                name: 'oleg',
                email: 'oleg@gmail.com',
                password: 'asga1412Afa!14',
            })

        expect(response.status).toBe(409)
        expect(response.body).toEqual({
            success: false,
            message: 'Такой пользователь уже существует',
        })
    })
})