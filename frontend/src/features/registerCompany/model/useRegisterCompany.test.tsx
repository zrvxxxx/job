import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook } from '@testing-library/react';
import { useNavigate } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import companyAPI from '@/entities/company/api/companyAPI';
import tokenStorage from '@/shared/lib/tokenStorage';

import useRegisterCompany from './useRegisterCompany';

vi.mock('@/entities/company/api/companyAPI');
vi.mock('@/shared/lib/tokenStorage');

vi.mock('react-router', async () => {
  const actual = await vi.importActual<typeof import('react-router')>('react-router');

  return {
    ...actual,
    useNavigate: vi.fn(),
  };
});

describe('useRegisterCompany', () => {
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

  const wrapper = ({ children }: any) => (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );

  it('Проверка что при успешной регистрации компании происходит переход на страницу работодателя', async () => {
    const navigate = vi.fn();

    vi.mocked(useNavigate).mockReturnValue(navigate);

    vi.mocked(tokenStorage.get).mockReturnValue('token');

    vi.mocked(companyAPI.register).mockResolvedValue({
      success: true,
      data: {
        id: 'company-id',
        name: 'company',
      },
    } as any);

    const setError = vi.fn();

    const { result } = renderHook(() => useRegisterCompany(setError), {
      wrapper,
    });

    const companyData = {
      name: 'company',
      description: 'company company',
    };

    await act(async () => {
      await result.current.onSubmit(companyData);
    });

    expect(tokenStorage.get).toHaveBeenCalled();

    expect(companyAPI.register).toHaveBeenCalledWith(
      companyData,
      'token',
    );

    expect(navigate).toHaveBeenCalledWith('/employer');

    expect(setError).not.toHaveBeenCalled();
  });

  it('Проверка что при существующей компании устанавливается ошибка формы', async () => {
    vi.mocked(tokenStorage.get).mockReturnValue('token');

    vi.mocked(companyAPI.register).mockResolvedValue({
      success: false,
      message: 'Компания уже существует',
    } as any);

    const setError = vi.fn();

    const { result } = renderHook(() => useRegisterCompany(setError), {
      wrapper,
    });

    await act(async () => {
      await expect(
        result.current.onSubmit({
          name: 'company',
          description: 'company company',
        }),
      ).rejects.toThrow();
    });

    expect(companyAPI.register).toHaveBeenCalledWith(
      {
        name: 'company',
        description: 'company company',
      },
      'token',
    );

    expect(setError).toHaveBeenCalledWith(
      'root.companyExist',
      {
        message: 'у вас уже есть компания с таким именем',
      },
    );
  });
});