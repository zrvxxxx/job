import bcrypt from 'bcrypt';
import { jwtVerify } from 'jose';
import { describe, expect, it, vi } from 'vitest';

import env from '@/config/env.js';
import generateAccessToken from '@/config/jwt.js';

import AuthService from './auth.service.js';
import type { AuthTokenPayload } from '@/types/token.js';

describe('AuthService', () => {
  it('Проверка что сервис отрабатывает корректно при отсутствии юзера в базе', async () => {
    const userRepositoryMock = {
      getByIdentifier: vi.fn().mockResolvedValue(undefined),
    };

    const authService = new AuthService(userRepositoryMock as any);

    const login = async () => {
      await authService.login({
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

    const authService = new AuthService(userRepositoryMock as any);

    const login = async () => {
      await authService.login({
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

    const authService = new AuthService(userRepositoryMock as any);

    const { token } = await authService.login({
      identifier: 'oleg',
      password: '12341241a!A',
    });

    const { payload }: { payload: AuthTokenPayload } = await jwtVerify(token, env.JWT_SECRET);

    if (payload.type !== 'user') {
      throw new Error()
    }

    expect(payload.data.userId).toBe('12345');
    expect(payload.data.username).toBe('oleg');
  });

  it('Проверка что getMe корректно обрабатывает токен и возвращает корректные данные', async () => {
    const token = await generateAccessToken({
      type: 'user',
      data: {
        userId: '12345',
        username: 'oleg'
      }
    });

    const authService = new AuthService(null as any);

    expect(await authService.getMe(token)).toEqual({
      id: '12345',
      name: 'oleg',
    });
  });
});
