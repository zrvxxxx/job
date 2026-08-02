import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook } from '@testing-library/react';
import { useNavigate } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import userAPI from '@/entities/user/api/userAPI';
import useUserStore from '@/entities/user/model/useUserStore';
import tokenStorage from '@/shared/lib/tokenStorage';

import useUserRegister from './useUserRegister';

vi.mock('@/entities/user/api/userAPI');
vi.mock('@/shared/lib/tokenStorage');

vi.mock('react-router', async () => {
  const actual = await vi.importActual<typeof import('react-router')>('react-router');

  return {
    ...actual,
    useNavigate: vi.fn(),
  };
});

describe('useUserRegister', () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: {
        mutations: {
          retry: false,
        },
      },
    });

    useUserStore.getState().clearUser();
  });

  const wrapper = ({ children }: any) => (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );

  it('Проверка что при успешной регистрации пользователь сохраняется и происходит переход', async () => {
    const navigate = vi.fn();

    vi.mocked(useNavigate).mockReturnValue(navigate);

    vi.mocked(userAPI.register).mockResolvedValue({
      success: true,
      data: {
        token: 'jwt-token',
        user: {
          id: 'user-id',
          name: 'Oleg',
          email: 'oleg@gmail.com',
        },
      },
    } as any);

    vi.mocked(tokenStorage.save).mockReturnValue(true);

    const setError = vi.fn();

    const { result } = renderHook(() => useUserRegister(setError), {
      wrapper,
    });

    await act(async () => {
      await result.current.onSubmit({
        name: 'Oleg',
        email: 'oleg@gmail.com',
        password: 'password',
        confirmPassword: 'password'
      });
    });

    expect(userAPI.register).toHaveBeenCalledWith({
      name: 'Oleg',
      email: 'oleg@gmail.com',
      password: 'password',
    });

    expect(tokenStorage.save).toHaveBeenCalledWith('jwt-token');

    expect(useUserStore.getState().user).toEqual({
      id: 'user-id',
      name: 'Oleg',
      email: 'oleg@gmail.com',
    });

    expect(navigate).toHaveBeenCalledWith('/');

    expect(setError).not.toHaveBeenCalled();
  });



  it('Проверка что при существующем пользователе устанавливается ошибка формы', async () => {
    vi.mocked(userAPI.register).mockResolvedValue({
      success: false,
    } as any);

    const setError = vi.fn();

    const { result } = renderHook(() => useUserRegister(setError), {
      wrapper,
    });

    await act(async () => {
      await expect(
        result.current.onSubmit({
          name: 'Oleg',
          email: 'oleg@gmail.com',
          password: 'password',
          confirmPassword: 'password'
        }),
      ).rejects.toThrow();
    });

    expect(setError).toHaveBeenCalledWith(
      'root.userExist',
      {
        message: 'пользователь с таким именем или почтой уже существует',
      },
    );
  });



  it('Проверка что при ошибке сохранения токена показывается alert', async () => {
    const navigate = vi.fn();

    vi.mocked(useNavigate).mockReturnValue(navigate);

    vi.mocked(userAPI.register).mockResolvedValue({
      success: true,
      data: {
        token: 'jwt-token',
        user: {
          id: 'user-id',
          name: 'Oleg',
          email: 'oleg@gmail.com',
        },
      },
    } as any);

    vi.mocked(tokenStorage.save).mockReturnValue(false);

    const alertMock = vi.spyOn(window, 'alert').mockImplementation(() => {});

    const setError = vi.fn();

    const { result } = renderHook(() => useUserRegister(setError), {
      wrapper,
    });

    await act(async () => {
      await result.current.onSubmit({
        name: 'Oleg',
        email: 'oleg@gmail.com',
        password: 'password',
        confirmPassword: 'password'
      });
    });

    expect(alertMock).toHaveBeenCalledWith(
      'Не удалось сохранить данные входа.',
    );

    expect(useUserStore.getState().user).toBeNull();

    expect(navigate).not.toHaveBeenCalled();

    alertMock.mockRestore();
  });
});