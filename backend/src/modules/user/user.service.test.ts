import bcrypt from 'bcrypt';
import { jwtVerify } from 'jose';
import { describe, expect, it, vi } from 'vitest';

import env from '@/config/env.js';

import UserService from './user.service.js';

describe('UserService', () => {
  it('Проверка что сервис отрабатывает корректно при отсутствии юзера в базе', async () => {
    const userRepositoryMock = {
      existsByEmailOrUsername: vi.fn().mockResolvedValue(false),
      create: vi.fn().mockResolvedValue({ id: '12345', name: 'oleg' }),
    };

    const userService = new UserService(userRepositoryMock as any);

    await userService.register({
      name: 'oleg',
      email: 'asdf@gmail.com',
      password: '12341241a!A',
    });

    expect(userRepositoryMock.existsByEmailOrUsername).toHaveBeenCalledWith(
      'oleg',
      'asdf@gmail.com',
    );
    expect(userRepositoryMock.create).toHaveBeenCalledTimes(1);
  });

  it('Проверка что если такой пользователь уже есть базе сервис отработает корректно и не сделает лишних запросов', async () => {
    const userRepositoryMock = {
      existsByEmailOrUsername: vi.fn().mockResolvedValue(true),
      create: vi.fn().mockResolvedValue({ id: '12345', name: 'oleg' }),
    };

    const userService = new UserService(userRepositoryMock as any);

    await expect(
      userService.register({
        name: 'oleg',
        email: 'asdf@gmail.com',
        password: '12341241a!A',
      }),
    ).rejects.toThrow('Такой пользователь уже существует');

    expect(userRepositoryMock.create).not.toHaveBeenCalled();
  });

  it('Проверка что сервис создаёт корректный хэшированный пароль', async () => {
    const userData = {
      name: 'oleg',
      email: 'asdf@gmail.com',
      password: '12341241a!A',
    };

    const userRepositoryMock = {
      existsByEmailOrUsername: vi.fn().mockResolvedValue(false),
      create: vi.fn().mockResolvedValue({ id: '12345', name: 'oleg' }),
    };

    const userService = new UserService(userRepositoryMock as any);
    await userService.register(userData);

    const hashedPasswordFromMockFunctionCall =
      userRepositoryMock.create.mock.calls[0]?.at(0)?.password;

    expect(await bcrypt.compare(userData.password, hashedPasswordFromMockFunctionCall)).toBe(true);
  });

  it('Проверка что сервис возвращает корректный токен', async () => {
    const userRepositoryMock = {
      existsByEmailOrUsername: vi.fn().mockResolvedValue(false),
      create: vi.fn().mockResolvedValue({ id: '12345', name: 'oleg' }),
    };

    const userService = new UserService(userRepositoryMock as any);

    const { token } = await userService.register({
      name: 'oleg',
      email: 'asdf@gmail.com',
      password: '12341241a!A',
    });

    const { payload } = await jwtVerify(token, env.JWT_SECRET);

    expect(payload['userId']).toBe('12345');
    expect(payload['username']).toBe('oleg');
  });
});
