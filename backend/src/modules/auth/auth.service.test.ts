import bcrypt from 'bcrypt';
import { jwtVerify } from 'jose';
import { describe, expect, it, vi } from 'vitest';

import env from '@/config/env.js';

import AuthService from './auth.service.js';

describe('AuthService', () => {
  it('Проверка что сервис отрабатывает корректно при отсутствии юзера в базе', async () => {
    const userRepositoryMock = {
      getByIdentifier: vi.fn().mockResolvedValue(undefined),
    };

    const userService = new AuthService(userRepositoryMock as any);

    const login = async () => {
      await userService.login({
        identifier: 'oleg',
        password: '12341241a!A',
      });
    };

    await expect(login).rejects.toThrow('Неверный логин или пароль');
  });

  it('Проверка что сервис отдаёт корректный токен', async () => {
    const hashedPassword = await bcrypt.hash('12341241a!A', 10);
    const userRepositoryMock = {
      getByIdentifier: vi
        .fn()
        .mockResolvedValue({ id: '12345', name: 'oleg', password: hashedPassword }),
    };

    const userService = new AuthService(userRepositoryMock as any);

    const login = async () => {
      await userService.login({
        identifier: 'oleg',
        password: '12341241a!A131',
      });
    };

    await expect(login).rejects.toThrow('Неверный логин или пароль');
  });

  it('Проверка что сервис отдаёт корректный токен', async () => {
    const hashedPassword = await bcrypt.hash('12341241a!A', 10);
    const userRepositoryMock = {
      getByIdentifier: vi
        .fn()
        .mockResolvedValue({ id: '12345', name: 'oleg', password: hashedPassword }),
    };

    const userService = new AuthService(userRepositoryMock as any);

    const { token } = await userService.login({
      identifier: 'oleg',
      password: '12341241a!A',
    });

    const { payload } = await jwtVerify(token, env.JWT_SECRET);

    expect(payload['userId']).toBe('12345');
    expect(payload['username']).toBe('oleg');
  });
});
