import { QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { queryClient } from '@/app/queryClient';
import tokenStorage from '@/shared/lib/tokenStorage';

import vacancyAPI from '../api/vacancyAPI';

import useMyVacanciesQuery from './useMyVacanciesQuery';

vi.mock('@/shared/lib/tokenStorage');
vi.mock('../api/vacancyAPI');

describe('useMyVacanciesQuery', () => {
  it('Проверка что хук получает вакансии пользователя', async () => {
    vi.mocked(tokenStorage.get).mockReturnValue('token');

    vi.mocked(vacancyAPI.getMy).mockResolvedValue({
      data: [
        {
          id: 'vacancy-id',
          title: 'Frontend Developer',
          salary: '3000',
          location: 'Remote',
          description: 'React developer',
          companyName: 'OpenAI',
          createdAt: '2026-08-02',
        },
      ],
    } as any);

    const wrapper = ({ children }: any) => (
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    );

    const { result } = renderHook(() => useMyVacanciesQuery(), {
      wrapper,
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(tokenStorage.get).toHaveBeenCalled();

    expect(vacancyAPI.getMy).toHaveBeenCalledWith('token');

    expect(result.current.data).toEqual([
      {
        id: 'vacancy-id',
        title: 'Frontend Developer',
        salary: '3000',
        location: 'Remote',
        description: 'React developer',
        companyName: 'OpenAI',
        createdAt: '2026-08-02',
      },
    ]);
  });
});