import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook } from '@testing-library/react';
import { useNavigate } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import userAPI from '@/entities/user/api/userAPI';
import useUserStore from '@/entities/user/model/useUserStore';
import tokenStorage from '@/shared/lib/tokenStorage';

import useUserLogin from './useUserLogin';

vi.mock('@/entities/user/api/userAPI');
vi.mock('@/shared/lib/tokenStorage');

vi.mock('react-router', async () => {
  const actual = await vi.importActual<typeof import('react-router')>('react-router');

  return {
    ...actual,
    useNavigate: vi.fn(),
  };
});


describe('useUserLogin', () => {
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


  it('Проверка что при успешном входе сохраняется токен, пользователь записывается в store и происходит переход', async () => {
    const navigate = vi.fn();

    vi.mocked(useNavigate).mockReturnValue(navigate);

    vi.mocked(userAPI.login).mockResolvedValue({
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

    const { result } = renderHook(() => useUserLogin(setError), {
      wrapper,
    });

    const loginData = {
      identifier: 'oleg@gmail.com',
      password: 'password',
    };

    await act(async () => {
      await result.current.onSubmit(loginData);
    });

    expect(userAPI.login).toHaveBeenCalledWith(loginData);

    expect(tokenStorage.save).toHaveBeenCalledWith('jwt-token');

    expect(useUserStore.getState().user).toEqual({
      id: 'user-id',
      name: 'Oleg',
      email: 'oleg@gmail.com',
    });

    expect(navigate).toHaveBeenCalledWith('/');

    expect(setError).not.toHaveBeenCalled();
  });



  it('Проверка что при неверных данных устанавливается ошибка формы', async () => {
    vi.mocked(userAPI.login).mockResolvedValue({
      success: false,
    } as any);

    const setError = vi.fn();

    const { result } = renderHook(() => useUserLogin(setError), {
      wrapper,
    });

    await act(async () => {
      await expect(
        result.current.onSubmit({
          identifier: 'wrong@gmail.com',
          password: 'wrong',
        }),
      ).rejects.toThrow();
    });

    expect(setError).toHaveBeenCalledWith('root.auth', {
      message: 'Неверный логин или пароль',
    });
  });

  it('Проверка что при ошибке сохранения токена показывается alert', async () => {
    const navigate = vi.fn();

    vi.mocked(useNavigate).mockReturnValue(navigate);

    vi.mocked(userAPI.login).mockResolvedValue({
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

    const { result } = renderHook(() => useUserLogin(setError), {
      wrapper,
    });

    await act(async () => {
      await result.current.onSubmit({
        identifier: 'oleg@gmail.com',
        password: 'password',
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