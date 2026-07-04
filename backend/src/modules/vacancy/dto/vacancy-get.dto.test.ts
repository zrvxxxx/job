import { describe, expect, it } from 'vitest';

import { vacancyGetDto } from './vacancy-get.dto.js';

describe('VacancyGetDto', () => {
    it('Проверка что dto подставляет дэфолтные значения правильно', () => {
        const params = vacancyGetDto({})

        expect(params).toEqual({
            limit: 20,
            offset: 0,
        })
    })

    it('Проверка что dto отрабатывает корректно когда отсутсвует аргумент offset', () => {
        const params = vacancyGetDto({ limit: 30 })

        expect(params).toEqual({
            limit: 30,
            offset: 0,
        })
    })

    it('Проверка что dto отрабатывает корректно когда отсутсвует аргумент limit', () => {
        const params = vacancyGetDto({ offset: 20 })

        expect(params).toEqual({
            limit: 20,
            offset: 20,
        })
    })

    it('Проверка что dto подставляет значения корректно', () => {
        const params = vacancyGetDto({ limit: 30, offset: 20 })

        expect(params).toEqual({
            limit: 30,
            offset: 20,
        })
    })

    it('Проверка что dto превращяет допустимые строки в числа', () => {
        const params = vacancyGetDto({ limit: '30', offset: '20' })

        expect(params).toEqual({
            limit: 30,
            offset: 20,
        })
    })

    it('Проверка что dto выбрасывает ошибку при бесконечном значении', () => {
        expect(() => vacancyGetDto({ limit: 3, offset: Infinity })).toThrow()
    })

    it('Проверка что dto выбрасывает ошибку если есть число с плавающей точкой', () => {
        expect(() => vacancyGetDto({ limit: 3.5, offset: 3 })).toThrow()
    })

    it('Проверка что dto выбрасывает ошибку если аргументы являются строками которые невозможно превратить в числа', () => {
        expect(() => vacancyGetDto({ limit: 'asdf', offset: 'asf' })).toThrow()
    })

    it('Проверка что dto выдаёт ошибку когда в аргументах есть быквы', () => {
        expect(() => vacancyGetDto({ limit: '30a', offset: '20a' })).toThrow()
    })

    it('Проверка что dto выдаёт ошибку когда в аргументах есть быква', () => {
        expect(() => vacancyGetDto({ limit: '30a', offset: '20' })).toThrow()
    })
})