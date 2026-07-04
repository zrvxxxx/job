import { jwtVerify } from 'jose';
import request from 'supertest'
import { describe, it } from "vitest";

import app from '@/app.js'
import env from '@/config/env.js';
import pool from '@/config/postgres.js';
import type { AuthTokenPayload } from '@/types/token.js';

describe('Users', () => {
    beforeEach(async () => {
        await pool.query('TRUNCATE TABLE users RESTART IDENTITY CASCADE');
    });

    it('Проверка что при создании пользователя сервер отдаёт корректный ответ и статус', async () => {
        const response = await request(app)
            .post('/users')
            .send({
                name: 'oleg',
                email: 'oleg@gmail.com',
                password: 'asga1412Afa!14',
            })

        expect(response.status).toBe(201)
        expect(response.body.success).toBe(true)
    })

    it('Проверка что сервер отдаст корректный ответ при попытке зарегистрироваться с уже существующими в базе данными пользователя', async () => {
        await pool.query(
            'INSERT INTO users (name, email, password) VALUES ($1, $2, $3)', 
            ['oleg', 'oleg@gmail.com', 'asga1412Afa!14'])

        const response = await request(app)
            .post('/users')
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

    it('Проверка что при регистрации сервер возвращает в ответе корректный токен', async () => {
        const response = await request(app)
            .post('/users')
            .send({
                name: 'oleg',
                email: 'oleg@gmail.com',
                password: '12345fasdfaA!sadf'
            })

        const { rows } = await pool.query("SELECT id FROM users WHERE name = 'oleg'")

        const tokenData = await jwtVerify(response.body.data.token, env.JWT_SECRET)

        const { type, data } = tokenData.payload as AuthTokenPayload

        if (type !== 'user') {
            throw new Error()
        }

        expect(data.userId).toBe(rows[0].id)
        expect(data.username).toBe('oleg')
    })
})