import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { useNavigate, useParams } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import companyAPI from '@/entities/company/api/companyAPI';
import tokenStorage from '@/shared/lib/tokenStorage';

import useDeleteCompany from './useDeleteCompany';

vi.mock('@/entities/company/api/companyAPI');
vi.mock('@/shared/lib/tokenStorage');

vi.mock('react-router', async () => {
  const actual = await vi.importActual<typeof import('react-router')>('react-router');

  return {
    ...actual,
    useNavigate: vi.fn(),
    useParams: vi.fn(),
  };
});

describe('useDeleteCompany', () => {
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
      id: 'company-id',
    } as any);
  });

  const wrapper = ({ children }: any) => (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );

  it('Проверка что при успешном удалении компании происходит переход в профиль работодателя', async () => {
    const navigate = vi.fn();

    vi.mocked(useNavigate).mockReturnValue(navigate);
    vi.mocked(tokenStorage.get).mockReturnValue('token');

    vi.mocked(companyAPI.delete).mockResolvedValue({
      success: true,
    } as any);

    const { result } = renderHook(() => useDeleteCompany(), {
      wrapper,
    });

    await act(async () => {
      await result.current.onClick();
    });

    expect(tokenStorage.get).toHaveBeenCalled();
    expect(companyAPI.delete).toHaveBeenCalledWith('company-id', 'token');
    expect(navigate).toHaveBeenCalledWith('/employer');
  });

  it('Проверка что при отсутствии токена происходит переход на страницу авторизации', async () => {
    const navigate = vi.fn();

    vi.mocked(useNavigate).mockReturnValue(navigate);
    vi.mocked(tokenStorage.get).mockReturnValue(null);

    const { result } = renderHook(() => useDeleteCompany(), {
      wrapper,
    });

    await act(async () => {
      await result.current.onClick();
    });

    expect(navigate).toHaveBeenCalledWith('/user/login');

    waitFor(() => {
      expect(companyAPI.delete).not.toHaveBeenCalled();
    })
  });

  it('Проверка что при истёкшем токене происходит переход на страницу авторизации', async () => {
    const navigate = vi.fn();

    vi.mocked(useNavigate).mockReturnValue(navigate);
    vi.mocked(tokenStorage.get).mockReturnValue('token');

    vi.mocked(companyAPI.delete).mockResolvedValue({
      success: false,
      message: 'Срок действия токена истек',
    } as any);

    const { result } = renderHook(() => useDeleteCompany(), {
      wrapper,
    });

    await act(async () => {
      await expect(result.current.onClick()).rejects.toThrow(
        'Срок действия токена истек',
      );
    });

    expect(companyAPI.delete).toHaveBeenCalledWith('company-id', 'token');
    expect(navigate).toHaveBeenCalledWith('/user/login');
  });

  it('Проверка что при неверном токене происходит переход на страницу авторизации', async () => {
    const navigate = vi.fn();

    vi.mocked(useNavigate).mockReturnValue(navigate);
    vi.mocked(tokenStorage.get).mockReturnValue('token');

    vi.mocked(companyAPI.delete).mockResolvedValue({
      success: false,
      message: 'Неверный токен авторизации',
    } as any);

    const { result } = renderHook(() => useDeleteCompany(), {
      wrapper,
    });

    await act(async () => {
      await expect(result.current.onClick()).rejects.toThrow(
        'Неверный токен авторизации',
      );
    });

    expect(companyAPI.delete).toHaveBeenCalledWith('company-id', 'token');
    expect(navigate).toHaveBeenCalledWith('/user/login');
  });
});