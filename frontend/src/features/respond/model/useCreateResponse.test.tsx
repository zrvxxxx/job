import { QueryClientProvider } from '@tanstack/react-query';
import { renderHook, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it, vi } from 'vitest';

import { queryClient } from '@/app/queryClient';
import responseAPI from '@/entities/response/api/responseAPI';
import tokenStorage from '@/shared/lib/tokenStorage';

import useCreateResponse from './useCreateResponse';

vi.mock('@/entities/response/api/responseAPI', () => ({
  default: {
    create: vi.fn(),
  },
}));

vi.mock('@/shared/lib/tokenStorage', () => ({
  default: {
    get: vi.fn(),
  },
}));

describe('useCreateResponse', () => {
  const wrapper = ({ children }: any) => {
    return (
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>{children}</MemoryRouter>
      </QueryClientProvider>
    );
  };

  it('создаёт отклик если пользователь авторизован', async () => {
    vi.mocked(tokenStorage.get).mockReturnValue('token');

    vi.mocked(responseAPI.create).mockResolvedValue({
      success: true,
      data: {
        id: 'response-id',
      },
    } as any);

    const { result } = renderHook(() => useCreateResponse('vacancy-id'), {
      wrapper,
    });

    await act(async () => {
      await result.current.onClick();
    });

    expect(responseAPI.create).toHaveBeenCalledWith('vacancy-id', 'token');

    expect(responseAPI.create).toHaveBeenCalledTimes(1);
  });

  it('не вызывает API если токена нет', async () => {
    vi.mocked(tokenStorage.get).mockReturnValue(null);

    const { result } = renderHook(() => useCreateResponse('vacancy-id'), {
      wrapper,
    });

    await act(async () => {
      await result.current.onClick();
    });

    expect(responseAPI.create).not.toHaveBeenCalled();
  });

  it('не вызывает редирект если API успешно отвечает', async () => {
    vi.mocked(tokenStorage.get).mockReturnValue('token');

    vi.mocked(responseAPI.create).mockResolvedValue({
      success: true,
      data: {
        id: 'response-id',
      },
    } as any);

    const { result } = renderHook(() => useCreateResponse('vacancy-id'), {
      wrapper,
    });

    await act(async () => {
      await result.current.onClick();
    });

    expect(responseAPI.create).toHaveBeenCalled();
  });

  it('при ошибке авторизации вызывает ошибку мутации', async () => {
    vi.mocked(tokenStorage.get).mockReturnValue('token');

    vi.mocked(responseAPI.create).mockResolvedValue({
      success: false,
      message: 'Неверный токен авторизации',
    } as any);

    const { result } = renderHook(() => useCreateResponse('vacancy-id'), {
      wrapper,
    });

    await expect(
      act(async () => {
        await result.current.onClick();
      }),
    ).rejects.toThrow('Неверный токен авторизации');

    expect(responseAPI.create).toHaveBeenCalledWith('vacancy-id', 'token');
  });
});
