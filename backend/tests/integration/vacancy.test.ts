import request from 'supertest'
import { describe, it } from "vitest";

import app from '@/app.js'

describe('Vacancy', () => {
    it('Проверка что сервер отдаёт корректные данные при корректном запросе', async () => {
        const response = await request(app)
            .get('/vacancies')
            .query({ limit: 40, offset: 20 })

        expect(response.status).toBe(201)
        expect(response.body.success).toBe(true)
        expect(response.body.data.vacancies.length).toBe(40)
    })
    
    it('Проверка что сервер отдаёт корректные результаты при пустом запросе', async () => {
        const response = await request(app)
            .get('/vacancies')
            .query({})

        expect(response.status).toBe(201)
        expect(response.body.success).toBe(true)
        expect(response.body.data.vacancies.length).toBe(20)
    })

    it('Проверка что сервер отдаёт корректные результаты при запросе только с одним параметром', async () => {
        const response = await request(app)
            .get('/vacancies')
            .query({ limit: 30 })

        expect(response.status).toBe(201)
        expect(response.body.success).toBe(true)
        expect(response.body.data.vacancies.length).toBe(30)
    })
    
    it('Проверка что сервер отдаёт ошибку при буквах в параметрах', async () => {
        const response = await request(app)
            .get('/vacancies')
            .query({ limit: 'asd', offset: 'asd' })

        expect(response.status).toBe(500)
        expect(response.body.success).toBe(false)
    })

    it('Проверка что сервер отдаёт ошибку при бесконечном значении в параметрах', async () => {
        const response = await request(app)
            .get('/vacancies')
            .query({ limit: Infinity, offset: 9 })

        expect(response.status).toBe(500)
        expect(response.body.success).toBe(false)
    })
})