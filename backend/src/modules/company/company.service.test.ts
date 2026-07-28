import { describe, expect, it, vi } from 'vitest';

import CompanyService from './company.service.js';

describe('CompanyService', () => {
  it('Проверка что сервис регистрирует компанию', async () => {
    const registerData = {
      name: 'OpenAI',
      description: 'AI company',
      ownerUserId: 'user-id',
    };

    const companyRepositoryMock = {
      create: vi.fn().mockResolvedValue({
        id: 'company-id',
        ...registerData,
      }),
    };

    const companyService = new CompanyService(companyRepositoryMock as any);

    const result = await companyService.register(registerData as any);

    expect(companyRepositoryMock.create).toHaveBeenCalledWith(registerData);
    expect(result).toEqual({
      id: 'company-id',
      ...registerData,
    });
  });

  it('Проверка что getWithVacancies возвращает компанию с вакансиями', async () => {
    const companyRepositoryMock = {
      getWithVacancies: vi.fn().mockResolvedValue([
        {
          company_id: 'company-id',
          company_name: 'OpenAI',
          company_description: 'AI company',
          company_created_at: '2026-07-27T10:00:00.000Z',
          vacancy_id: 'vacancy-id-1',
          vacancy_title: 'Frontend Developer',
          vacancy_salary: '150000',
          vacancy_location: 'Remote',
          vacancy_description: 'React, TypeScript',
        },
        {
          company_id: 'company-id',
          company_name: 'OpenAI',
          company_description: 'AI company',
          company_created_at: '2026-07-27T10:00:00.000Z',
          vacancy_id: 'vacancy-id-2',
          vacancy_title: 'Backend Developer',
          vacancy_salary: '180000',
          vacancy_location: 'Stockholm',
          vacancy_description: 'Node.js, PostgreSQL',
        },
      ]),
    };

    const companyService = new CompanyService(companyRepositoryMock as any);

    const result = await companyService.getWithVacancies('company-id');

    expect(companyRepositoryMock.getWithVacancies).toHaveBeenCalledWith('company-id');
    expect(result).toEqual({
      id: 'company-id',
      name: 'OpenAI',
      description: 'AI company',
      createdAt: '2026-07-27T10:00:00.000Z',
      vacancies: [
        {
          id: 'vacancy-id-1',
          title: 'Frontend Developer',
          salary: '150000',
          location: 'Remote',
          companyName: 'OpenAI',
        },
        {
          id: 'vacancy-id-2',
          title: 'Backend Developer',
          salary: '180000',
          location: 'Stockholm',
          companyName: 'OpenAI',
        },
      ],
    });
  });

  it('Проверка что getMine корректно маппит компании пользователя', async () => {
    const companyRepositoryMock = {
      getAllByUserId: vi.fn().mockResolvedValue([
        {
          id: 'company-id-1',
          name: 'OpenAI',
          description: 'AI company',
          owner_user_id: 'user-id',
          created_at: '2026-07-27T10:00:00.000Z',
        },
        {
          id: 'company-id-2',
          name: 'Other Company',
          description: 'Another company',
          owner_user_id: 'user-id',
          created_at: '2026-07-27T11:00:00.000Z',
        },
      ]),
    };

    const companyService = new CompanyService(companyRepositoryMock as any);

    const result = await companyService.getMine('user-id');

    expect(companyRepositoryMock.getAllByUserId).toHaveBeenCalledWith('user-id');
    expect(result).toEqual([
      {
        id: 'company-id-1',
        name: 'OpenAI',
        description: 'AI company',
        ownerUserId: 'user-id',
        createdAt: '2026-07-27T10:00:00.000Z',
      },
      {
        id: 'company-id-2',
        name: 'Other Company',
        description: 'Another company',
        ownerUserId: 'user-id',
        createdAt: '2026-07-27T11:00:00.000Z',
      },
    ]);
  });
});
