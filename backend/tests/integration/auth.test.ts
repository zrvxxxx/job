import bcrypt from 'bcrypt'
import { jwtVerify } from 'jose';
import request from 'supertest'
import { describe, it } from "vitest";

import app from '@/app.js'
import env from '@/config/env.js';
import pool from '@/config/postgres.js';

describe('Auth', () => {
    beforeEach(async () => {
        await pool.query('TRUNCATE TABLE users RESTART IDENTITY CASCADE');
    });

    it('Проверка что попытке входа сервер возвращает корректный ответ', async () => {
        const hashedPassword = await bcrypt.hash('12345fasdfaA!sadf', 10)

        const query = 'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *'
        await pool.query(query, ['oleg', 'oleg@gmail.com', hashedPassword])

        const response = await request(app)
            .post('/auth')
            .send({
                identifier: 'oleg',
                password: '12345fasdfaA!sadf'
            })

        expect(response.status).toBe(201)
        expect(response.body.success).toBe(true)
        expect(typeof response.body.data.token).toBe('string')
    })

    it('Проверка что попытке входа сервер создаёт корректный токен', async () => {
        const hashedPassword = await bcrypt.hash('12345fasdfaA!sadf', 10)

        const query = 'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *'
        const { rows } = await pool.query(query, ['oleg', 'oleg@gmail.com', hashedPassword])

        const response = await request(app)
            .post('/auth')
            .send({
                identifier: 'oleg',
                password: '12345fasdfaA!sadf'
            })

        const tokenData = await jwtVerify(response.body.data.token, env.JWT_SECRET)

        expect(tokenData.payload['userId']).toBe(rows[0].id)
        expect(tokenData.payload['username']).toBe('oleg')
    })

    it('Проверка что попытке входа на несуществующий аккаунт сервер выдаёт ошибку', async () => {
        const response = await request(app)
            .post('/auth')
            .send({
                identifier: 'oleg',
                password: '12345fasdfaA!sadf'
            })

        expect(response.error).not.toBe(false)
    })
})