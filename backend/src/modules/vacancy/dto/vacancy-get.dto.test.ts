import { describe, expect, it } from 'vitest';

import { VacancyGetDto } from './vacancy-get.dto.js';

describe('VacancyGetDto', () => {
    it('Проверка что dto подставляет дэфолтные значения правильно', () => {
        const vacancyGetDto = VacancyGetDto({})

        expect(vacancyGetDto).toEqual({
            limit: 20,
            offset: 0,
        })
    })

    it('Проверка что dto отрабатывает корректно когда отсутсвует аргумент offset', () => {
        const vacancyGetDto = VacancyGetDto({ limit: 30 })

        expect(vacancyGetDto).toEqual({
            limit: 30,
            offset: 0,
        })
    })

    it('Проверка что dto отрабатывает корректно когда отсутсвует аргумент limit', () => {
        const vacancyGetDto = VacancyGetDto({ offset: 20 })

        expect(vacancyGetDto).toEqual({
            limit: 20,
            offset: 20,
        })
    })

    it('Проверка что dto подставляет значения корректно', () => {
        const vacancyGetDto = VacancyGetDto({ limit: 30, offset: 20 })

        expect(vacancyGetDto).toEqual({
            limit: 30,
            offset: 20,
        })
    })

    it('Проверка что dto превращяет допустимые строки в числа', () => {
        const vacancyGetDto = VacancyGetDto({ limit: '30', offset: '20' })

        expect(vacancyGetDto).toEqual({
            limit: 30,
            offset: 20,
        })
    })

    it('Проверка что dto выбрасывает ошибку при бесконечном значении', () => {
        expect(() => VacancyGetDto({ limit: 3, offset: Infinity })).toThrow()
    })

    it('Проверка что dto выбрасывает ошибку если есть число с плавающей точкой', () => {
        expect(() => VacancyGetDto({ limit: 3.5, offset: 3 })).toThrow()
    })

    it('Проверка что dto выбрасывает ошибку если аргументы являются строками которые невозможно превратить в числа', () => {
        expect(() => VacancyGetDto({ limit: 'asdf', offset: 'asf' })).toThrow()
    })

    it('Проверка что dto выдаёт ошибку когда в аргументах есть быквы', () => {
        expect(() => VacancyGetDto({ limit: '30a', offset: '20a' })).toThrow()
    })

    it('Проверка что dto выдаёт ошибку когда в аргументах есть быква', () => {
        expect(() => VacancyGetDto({ limit: '30a', offset: '20' })).toThrow()
    })
})