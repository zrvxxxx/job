import { describe, expect, it, vi } from 'vitest';

import ConflictError from '@/errors/ConflictError.js';

import ResponseService from './response.service.js';

describe('ResponseService', () => {
  it('Проверка что сервис создаёт отклик, если такого отклика ещё нет', async () => {
    const responseRepositoryMock = {
      existsByUserIdAndVacancyId: vi.fn().mockResolvedValue(false),
      create: vi.fn().mockResolvedValue({
        id: 'response-id',
        userId: 'user-id',
        vacancyId: 'vacancy-id',
      }),
    };

    const responseService = new ResponseService(responseRepositoryMock as any);

    const result = await responseService.create('user-id', 'vacancy-id');

    expect(responseRepositoryMock.existsByUserIdAndVacancyId).toHaveBeenCalledWith(
      'user-id',
      'vacancy-id',
    );
    expect(responseRepositoryMock.create).toHaveBeenCalledWith('user-id', 'vacancy-id');
    expect(result).toEqual({
      id: 'response-id',
      userId: 'user-id',
      vacancyId: 'vacancy-id',
    });
  });

  it('Проверка что сервис выбрасывает ошибку, если отклик уже существует', async () => {
    const responseRepositoryMock = {
      existsByUserIdAndVacancyId: vi.fn().mockResolvedValue(true),
      create: vi.fn(),
    };

    const responseService = new ResponseService(responseRepositoryMock as any);

    const createResponse = async () => {
      await responseService.create('user-id', 'vacancy-id');
    };

    await expect(createResponse).rejects.toThrow(ConflictError);
    await expect(createResponse).rejects.toThrow('такой отклик уже существует');

    expect(responseRepositoryMock.existsByUserIdAndVacancyId).toHaveBeenCalledWith(
      'user-id',
      'vacancy-id',
    );
    expect(responseRepositoryMock.create).not.toHaveBeenCalled();
  });
});
