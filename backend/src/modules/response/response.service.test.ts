import { describe, expect, it, vi } from 'vitest';

import ConflictError from '@/errors/ConflictError.js';

import ResponseService from './response.service.js';

vi.mock('@/infrastructure/kafka/producer.js', () => ({
  sendMessage: vi.fn(),
}));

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

    const userServiceMock = {
      getByVacancyId: vi.fn(),
    };

    const responseService = new ResponseService(
      responseRepositoryMock as any,
      userServiceMock as any,
    );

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

    const userServiceMock = {
      getByVacancyId: vi.fn(),
    };

    const responseService = new ResponseService(
      responseRepositoryMock as any,
      userServiceMock as any,
    );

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

  it('Проверка что getMine корректно маппит данные', async () => {
    const responseRepositoryMock = {
      getByOptionsAndUserId: vi.fn().mockResolvedValue([
        {
          response_created_at: '2026-08-02T10:00:00.000Z',
          user_name: 'Oleg',
          user_email: 'oleg@gmail.com',
          company_name: 'OpenAI',
          vacancy_title: 'Frontend Developer',
          vacancy_location: 'Remote',
        },
      ]),
    };

    const userServiceMock = {
      getByVacancyId: vi.fn(),
    };

    const responseService = new ResponseService(
      responseRepositoryMock as any,
      userServiceMock as any,
    );

    const options = {
      limit: 20,
      offset: 0,
    };

    const result = await responseService.getMine(options as any, 'user-id');

    expect(responseRepositoryMock.getByOptionsAndUserId).toHaveBeenCalledWith(options, 'user-id');

    expect(result).toEqual([
      {
        created_at: '2026-08-02T10:00:00.000Z',
        user: {
          name: 'Oleg',
          email: 'oleg@gmail.com',
        },
        company: {
          name: 'OpenAI',
        },
        vacancy: {
          title: 'Frontend Developer',
          location: 'Remote',
        },
      },
    ]);
  });

  it('Проверка что getMine возвращает пустой массив если откликов нет', async () => {
    const responseRepositoryMock = {
      getByOptionsAndUserId: vi.fn().mockResolvedValue([]),
    };

    const userServiceMock = {
      getByVacancyId: vi.fn(),
    };

    const responseService = new ResponseService(
      responseRepositoryMock as any,
      userServiceMock as any,
    );

    const result = await responseService.getMine({ limit: 20, offset: 0 } as any, 'user-id');

    expect(result).toEqual([]);
  });
});
