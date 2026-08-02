import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { useNavigate, useParams } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import vacancyAPI from '@/entities/vacancy/api/vacancyAPI';
import tokenStorage from '@/shared/lib/tokenStorage';

import useDeleteVacancy from './useDeleteVacancy';

vi.mock('@/entities/vacancy/api/vacancyAPI');
vi.mock('@/shared/lib/tokenStorage');

vi.mock('react-router', async () => {
  const actual = await vi.importActual<typeof import('react-router')>('react-router');

  return {
    ...actual,
    useNavigate: vi.fn(),
    useParams: vi.fn(),
  };
});

describe('useDeleteVacancy', () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: {
        mutations: {
          retry: false,
        },
      },
    });

    vi.clearAllMocks();

    vi.mocked(useParams).mockReturnValue({
      id: 'vacancy-id',
    } as any);
  });

  const wrapper = ({ children }: any) => (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );

  it('Проверка что при успешном удалении вакансии происходит переход на страницу работодателя', async () => {
    const navigate = vi.fn();

    vi.mocked(useNavigate).mockReturnValue(navigate);
    vi.mocked(tokenStorage.get).mockReturnValue('token');

    vi.mocked(vacancyAPI.delete).mockResolvedValue({
      success: true,
      data: {
        id: 'vacancy-id',
      },
    } as any);

    const { result } = renderHook(() => useDeleteVacancy(), {
      wrapper,
    });

    await act(async () => {
      await result.current.onClick();
    });

    expect(tokenStorage.get).toHaveBeenCalled();
    expect(vacancyAPI.delete).toHaveBeenCalledWith('vacancy-id', 'token');
    expect(navigate).toHaveBeenCalledWith('/employer');
  });


  it('Проверка что при отсутствии токена происходит переход на страницу авторизации', async () => {
    const navigate = vi.fn();

    vi.mocked(useNavigate).mockReturnValue(navigate);
    vi.mocked(tokenStorage.get).mockReturnValue(null);

    const { result } = renderHook(() => useDeleteVacancy(), {
      wrapper,
    });

    await act(async () => {
      await result.current.onClick();
    });

    expect(navigate).toHaveBeenCalledWith('/user/login');

    waitFor(() => {
      expect(vacancyAPI.delete).not.toHaveBeenCalled();
    })
  });


  it('Проверка что при истёкшем токене происходит переход на страницу авторизации', async () => {
    const navigate = vi.fn();

    vi.mocked(useNavigate).mockReturnValue(navigate);
    vi.mocked(tokenStorage.get).mockReturnValue('token');

    vi.mocked(vacancyAPI.delete).mockResolvedValue({
      success: false,
      message: 'Срок действия токена истек',
    } as any);

    const { result } = renderHook(() => useDeleteVacancy(), {
      wrapper,
    });

    await act(async () => {
      await expect(result.current.onClick()).rejects.toThrow(
        'Срок действия токена истек',
      );
    });

    expect(vacancyAPI.delete).toHaveBeenCalledWith('vacancy-id', 'token');
    expect(navigate).toHaveBeenCalledWith('/user/login');
  });


  it('Проверка что при неверном токене происходит переход на страницу авторизации', async () => {
    const navigate = vi.fn();

    vi.mocked(useNavigate).mockReturnValue(navigate);
    vi.mocked(tokenStorage.get).mockReturnValue('token');

    vi.mocked(vacancyAPI.delete).mockResolvedValue({
      success: false,
      message: 'Неверный токен авторизации',
    } as any);

    const { result } = renderHook(() => useDeleteVacancy(), {
      wrapper,
    });

    await act(async () => {
      await expect(result.current.onClick()).rejects.toThrow(
        'Неверный токен авторизации',
      );
    });

    expect(vacancyAPI.delete).toHaveBeenCalledWith('vacancy-id', 'token');
    expect(navigate).toHaveBeenCalledWith('/user/login');
  });
});