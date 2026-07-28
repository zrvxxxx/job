import { describe, expect, it, vi } from 'vitest';

import ConflictError from '@/errors/ConflictError.js';

import VacancyService from './vacancy.service.js';

describe('VacancyService', () => {
  it('Проверка что сервис создаёт вакансию, если такой вакансии ещё нет', async () => {
    const vacancyOptions = {
      title: 'Frontend Developer',
      salary: '150000',
      location: 'Remote',
      description: 'React, TypeScript',
      companyId: 'company-id',
    };

    const vacancyRepositoryMock = {
      existsByOptions: vi.fn().mockResolvedValue(false),
      create: vi.fn().mockResolvedValue({
        id: 'vacancy-id',
        ...vacancyOptions,
      }),
    };

    const vacancyService = new VacancyService(vacancyRepositoryMock as any);

    const result = await vacancyService.create(vacancyOptions as any);

    expect(vacancyRepositoryMock.existsByOptions).toHaveBeenCalledWith(vacancyOptions);
    expect(vacancyRepositoryMock.create).toHaveBeenCalledWith(vacancyOptions);
    expect(result).toEqual({
      id: 'vacancy-id',
      ...vacancyOptions,
    });
  });

  it('Проверка что сервис выбрасывает ошибку, если такая вакансия уже существует', async () => {
    const vacancyOptions = {
      title: 'Frontend Developer',
      salary: '150000',
      location: 'Remote',
      description: 'React, TypeScript',
      companyId: 'company-id',
    };

    const vacancyRepositoryMock = {
      existsByOptions: vi.fn().mockResolvedValue(true),
      create: vi.fn(),
    };

    const vacancyService = new VacancyService(vacancyRepositoryMock as any);

    const createVacancy = async () => {
      await vacancyService.create(vacancyOptions as any);
    };

    await expect(createVacancy).rejects.toThrow(ConflictError);
    await expect(createVacancy).rejects.toThrow('у вас уже существует такая вакансия');

    expect(vacancyRepositoryMock.existsByOptions).toHaveBeenCalledWith(vacancyOptions);
    expect(vacancyRepositoryMock.create).not.toHaveBeenCalled();
  });

  it('Проверка что get корректно маппит вакансии', async () => {
    const vacancyRepositoryMock = {
      get: vi.fn().mockResolvedValue([
        {
          id: 'vacancy-id',
          title: 'Frontend Developer',
          salary: '150000',
          location: 'Remote',
          description: 'React, TypeScript',
          created_at: '2026-07-27T10:00:00.000Z',
          company_name: 'company name',
        },
      ]),
    };

    const vacancyService = new VacancyService(vacancyRepositoryMock as any);

    const result = await vacancyService.get({ limit: 20, offset: 0 } as any);

    expect(vacancyRepositoryMock.get).toHaveBeenCalledWith({ limit: 20, offset: 0 });
    expect(result).toEqual([
      {
        id: 'vacancy-id',
        title: 'Frontend Developer',
        salary: '150000',
        location: 'Remote',
        description: 'React, TypeScript',
        createdAt: '2026-07-27T10:00:00.000Z',
        companyName: 'company name',
      },
    ]);
  });

  it('Проверка что getMine корректно маппит вакансии пользователя', async () => {
    const vacancyRepositoryMock = {
      getAllByUserId: vi.fn().mockResolvedValue([
        {
          id: 'vacancy-id',
          title: 'Backend Developer',
          salary: '180000',
          location: 'Stockholm',
          description: 'Node.js, PostgreSQL',
          created_at: '2026-07-27T11:00:00.000Z',
          company_name: 'My Company',
        },
      ]),
    };

    const vacancyService = new VacancyService(vacancyRepositoryMock as any);

    const result = await vacancyService.getMine('user-id');

    expect(vacancyRepositoryMock.getAllByUserId).toHaveBeenCalledWith('user-id');
    expect(result).toEqual([
      {
        id: 'vacancy-id',
        title: 'Backend Developer',
        salary: '180000',
        location: 'Stockholm',
        description: 'Node.js, PostgreSQL',
        createdAt: '2026-07-27T11:00:00.000Z',
        companyName: 'My Company',
      },
    ]);
  });

  it('Проверка что getWithCompany возвращает вакансию вместе с компанией', async () => {
    const vacancyRepositoryMock = {
      getById: vi.fn().mockResolvedValue({
        id: 'vacancy-id',
        title: 'Frontend Developer',
        salary: '150000',
        location: 'Remote',
        description: 'React, TypeScript',
        created_at: '2026-07-27T12:00:00.000Z',
        company_id: 'company-id',
        company_name: 'company name',
        company_created_at: '2026-07-20T09:00:00.000Z',
      }),
    };

    const vacancyService = new VacancyService(vacancyRepositoryMock as any);

    const result = await vacancyService.getWithCompany('vacancy-id');

    expect(vacancyRepositoryMock.getById).toHaveBeenCalledWith('vacancy-id');
    expect(result).toEqual({
      id: 'vacancy-id',
      title: 'Frontend Developer',
      salary: '150000',
      location: 'Remote',
      description: 'React, TypeScript',
      createdAt: '2026-07-27T12:00:00.000Z',
      company: {
        id: 'company-id',
        name: 'company name',
        createdAt: '2026-07-20T09:00:00.000Z',
      },
    });
  });
});
