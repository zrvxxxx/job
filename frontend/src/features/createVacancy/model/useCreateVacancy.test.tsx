import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, act } from '@testing-library/react';
import { useNavigate } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import tokenStorage from '@/shared/lib/tokenStorage';

import createVacancyAPI from '../api/createVacancyAPI';

import useCreateVacancy from './useCreateVacancy';

vi.mock('@/shared/lib/tokenStorage');

vi.mock('../api/createVacancyAPI');

vi.mock('react-router', async () => {
  const actual = await vi.importActual<typeof import('react-router')>('react-router');

  return {
    ...actual,
    useNavigate: vi.fn(),
  };
});

describe('useCreateVacancy', () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: {
        mutations: {
          retry: false,
        },
      },
    });
  });

  it('Проверка что при успешном создании вакансии происходит переход на страницу работодателя', async () => {
    const navigate = vi.fn();
    const setError = vi.fn();

    vi.mocked(useNavigate).mockReturnValue(navigate);

    vi.mocked(tokenStorage.get).mockReturnValue('token');

    vi.mocked(createVacancyAPI.create).mockResolvedValue({
      success: true,
      data: {},
    } as any);

    const wrapper = ({ children }: any) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );

    const { result } = renderHook(() => useCreateVacancy(setError), {
      wrapper,
    });

    const formData = {
      title: 'Frontend',
      salary: '3000',
      location: 'Remote',
      description: 'React',
      companyId: 'company-id',
    };

    await act(async () => {
      await result.current.onSubmit(formData);
    });

    expect(createVacancyAPI.create).toHaveBeenCalledWith(formData, 'token');
    expect(navigate).toHaveBeenCalledWith('/employer');
    expect(setError).not.toHaveBeenCalled();
  });
});
