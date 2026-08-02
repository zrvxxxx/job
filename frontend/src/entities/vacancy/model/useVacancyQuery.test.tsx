import { QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { useParams } from 'react-router';
import { describe, expect, it, vi } from 'vitest';

import { queryClient } from '@/app/queryClient';

import vacancyAPI from '../api/vacancyAPI';

import useVacancyQuery from './useVacancyQuery';

vi.mock('react-router', async () => {
  const actual = await vi.importActual<typeof import('react-router')>('react-router');

  return {
    ...actual,
    useParams: vi.fn(),
  };
});

vi.mock('../api/vacancyAPI');

describe('useVacancyQuery', () => {
  it('Проверка что хук получает вакансию вместе с компанией', async () => {
    vi.mocked(useParams).mockReturnValue({
      id: 'vacancy-id',
    } as any);

    vi.mocked(vacancyAPI.getWithCompany).mockResolvedValue({
      data: {
        id: 'vacancy-id',
        title: 'Frontend Developer',
        salary: '3000',
        location: 'Remote',
        description: 'React developer',
        createdAt: '2026-08-02',
        company: {
          id: 'company-id',
          name: 'OpenAI',
          createdAt: '2026-07-20',
        },
      },
    } as any);

    const wrapper = ({ children }: any) => (
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    );

    const { result } = renderHook(() => useVacancyQuery(), {
      wrapper,
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(vacancyAPI.getWithCompany).toHaveBeenCalledWith('vacancy-id');

    expect(result.current.data).toEqual({
      id: 'vacancy-id',
      title: 'Frontend Developer',
      salary: '3000',
      location: 'Remote',
      description: 'React developer',
      createdAt: '2026-08-02',
      company: {
        id: 'company-id',
        name: 'OpenAI',
        createdAt: '2026-07-20',
      },
    });
  });
});