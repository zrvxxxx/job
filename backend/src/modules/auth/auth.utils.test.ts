import { describe, it } from "vitest";

import { extractToken } from "./auth.utils.js";

describe('AuthUtils', () => {
    it('Проверка что функция корректно обрабатывает заголовок', () => {
        const get = vi.fn().mockReturnValue('Bearer token')

        const req = { get }

        expect(extractToken(req as any)).toBe('token')
    })

    it('Проверка что функция корректно обрабатывает заголовок без токена', () => {
        const get = vi.fn().mockReturnValue('Bearer')

        const req = { get }

        expect(() => extractToken(req as any)).toThrow('Некорректный токен')
    })

    it('Проверка что функция корректно обрабатывает пустой заголовок', () => {
        const get = vi.fn().mockReturnValue('')

        const req = { get }

        expect(() => extractToken(req as any)).toThrow('Токен отсутствует')
    })
})