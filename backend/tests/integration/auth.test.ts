import bcrypt from 'bcrypt'
import { jwtVerify } from 'jose';
import request from 'supertest'
import { describe, it } from "vitest";

import app from '@/app.js'
import env from '@/config/env.js';
import generateAccessToken from '@/config/jwt.js';
import pool from '@/config/postgres.js';
import type { AuthTokenPayload } from '@/types/token.js';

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

        const { type, data } = tokenData.payload as AuthTokenPayload

        if (type !== 'user') {
            throw new Error()
        }

        expect(data.userId).toBe(rows[0].id)
        expect(data.username).toBe('oleg')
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

    it('Проверка что путь /auth/me отадёт корректные данные', async () => {
        const hashedPassword = await bcrypt.hash('12345fasdfaA!sadf', 10)

        const query = 'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *'
        const { rows } = await pool.query(query, ['oleg', 'oleg@gmail.com', hashedPassword])
        const userData = rows[0]

        const token = await generateAccessToken({
            type: 'user',
            data: {
                userId: userData.id,
                username: userData.name
            }
        })

        const response = await request(app)
            .get('/auth/me')
            .set('Authorization', `Bearer ${token}`)

        expect(response.status).toBe(201)
        expect(response.body).toEqual({
            success: true,
            data: {
                id: userData.id,
                name: userData.name,
            },
        })
    })

    it('Проверка что путь /auth/me при пустом заголовке вернёт ошибку', async () => {
        const response = await request(app)
            .get('/auth/me')
            .set('Authorization', ``)

        expect(response.status).toBe(401)
        expect(response.body).toEqual({
            success: false,
            message: 'Токен отсутствует'
        })
    })

    it('Проверка что путь /auth/me при отсутствии токена вернёт ошибку', async () => {
        const response = await request(app)
            .get('/auth/me')
            .set('Authorization', `Bearer`)

        expect(response.status).toBe(401)
        expect(response.body).toEqual({
            success: false,
            message: 'Некорректный токен'
        })
    })

    it('Проверка что путь /auth/me при отсутствии токена вернёт ошибку', async () => {
        const response = await request(app)
            .get('/auth/me')

        expect(response.status).toBe(401)
        expect(response.body).toEqual({
            success: false,
            message: 'Токен отсутствует'
        })
    })
})