import tokenStore from '@/shared/lib/tokenStore';

import userAPI from '../api/userAPI';

import useUserStore from './useUserStore';

const initAuth = async () => {
  try {
    const token = await tokenStore.get();
    if (!token) {
      throw new Error();
    }

    const { success, data } = await userAPI.getMe(token);
    if (!success) {
      throw new Error();
    }

    useUserStore.getState().setUser(data);
  } catch {
    useUserStore.getState().clearUser();
  }
};

export default initAuth;
