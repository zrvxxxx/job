import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import vacancyAPI from '../api/vacancyAPI';

import useVacanciesQuery from './useVacanciesQuery';

vi.mock('../api/vacancyAPI');

describe('useVacanciesQuery', () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });
  
  it('Проверка что хук получает первую страницу вакансий', async () => {
    vi.mocked(vacancyAPI.get).mockResolvedValue({
      success: true,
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

    const { result } = renderHook(() => useVacanciesQuery(), {
      wrapper,
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(vacancyAPI.get).toHaveBeenCalledWith({
      limit: 20,
      offset: 0,
    });

    expect(result.current.data?.pages).toEqual([
      [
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
    ]);
  });

  it('Проверка что хук переходит в состояние ошибки при неуспешном ответе API', async () => {
    vi.mocked(vacancyAPI.get).mockResolvedValue({
      success: false,
      data: null,
    } as any);

    const wrapper = ({ children }: any) => (
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    );

    const { result } = renderHook(() => useVacanciesQuery(), {
      wrapper,
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(vacancyAPI.get).toHaveBeenCalledWith({
      limit: 20,
      offset: 0,
    });
  });
});