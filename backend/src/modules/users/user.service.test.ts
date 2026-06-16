import { describe, expect, it, vi } from "vitest";

import UserService from './user.service'

describe('UserService', () => {
    it('Проверка что сервис отрабатывает корректно при отсутствии юзера в базе', async () => {
        const userRepositoryMock = {
            existsByEmailOrUsername: vi.fn().mockResolvedValue(false),
            create: vi.fn().mockResolvedValue(undefined)
        }

        const userService = new UserService(userRepositoryMock as any)

        await userService.register({
            name: 'oleg',
            email: 'asdf@gmail.com',
            password: '12341241a!A'
        })

        expect(userRepositoryMock.existsByEmailOrUsername).toHaveBeenCalledWith({
            name: 'oleg', email: 'asdf@gmail.com'
        })
        expect(userRepositoryMock.create).toHaveBeenCalledTimes(1)
    })

    it('Проверка что если пользователь есть в базе сервис отработает корректно и не сделает лишних запросов', async () => {
        const userRepositoryMock = {
            existsByEmailOrUsername: vi.fn().mockResolvedValue(true),
            create: vi.fn().mockResolvedValue(undefined)
        }

        const userService = new UserService(userRepositoryMock as any)

        await expect(userService.register({
            name: 'oleg',
            email: 'asdf@gmail.com',
            password: '12341241a!A'
        })).rejects.toThrow('Такой пользователь уже существует')

        expect(userRepositoryMock.create).not.toHaveBeenCalled()
    })
})