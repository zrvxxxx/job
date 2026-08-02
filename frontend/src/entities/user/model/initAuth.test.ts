import { beforeEach, describe, expect, it, vi } from 'vitest';

import tokenStorage from '@/shared/lib/tokenStorage';

import userAPI from '../api/userAPI';

import initAuth from './initAuth';
import useUserStore from './useUserStore';

vi.mock('@/shared/lib/tokenStorage');
vi.mock('../api/userAPI');

describe('initAuth', () => {
  beforeEach(() => {
    useUserStore.getState().clearUser();
  });

  it('Проверка что пользователь сохраняется при корректном токене', async () => {
    vi.mocked(tokenStorage.get).mockReturnValue('token');

    vi.mocked(userAPI.getMe).mockResolvedValue({
      success: true,
      data: {
        id: 'user-id',
        name: 'Oleg',
        email: 'oleg@gmail.com',
      },
    } as any);

    await initAuth();

    expect(tokenStorage.get).toHaveBeenCalledWith('job_token');
    expect(userAPI.getMe).toHaveBeenCalledWith('token');

    expect(useUserStore.getState().user).toEqual({
      id: 'user-id',
      name: 'Oleg',
      email: 'oleg@gmail.com',
    });
  });

  it('Проверка что пользователь очищается при отсутствии токена', async () => {
    vi.mocked(tokenStorage.get).mockReturnValue(null);

    await initAuth();

    expect(userAPI.getMe).not.toHaveBeenCalled();
    expect(useUserStore.getState().user).toBeNull();
  });

  it('Проверка что пользователь очищается при неуспешном ответе сервера', async () => {
    vi.mocked(tokenStorage.get).mockReturnValue('token');

    vi.mocked(userAPI.getMe).mockResolvedValue({
      success: false,
      data: null,
    } as any);

    await initAuth();

    expect(useUserStore.getState().user).toBeNull();
  });

  it('Проверка что пользователь очищается при ошибке запроса', async () => {
    vi.mocked(tokenStorage.get).mockReturnValue('token');

    vi.mocked(userAPI.getMe).mockRejectedValue(new Error());

    await initAuth();

    expect(useUserStore.getState().user).toBeNull();
  });
});
