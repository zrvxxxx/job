import tokenStorage from '@/shared/lib/token-storage';

import userAPI from '../api/userAPI';

import useUserStore from './useUserStore';

const initAuth = async () => {
  try {
    const token = tokenStorage.get('job_token');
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
