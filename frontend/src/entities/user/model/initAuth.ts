import tokenStorage from '@/shared/lib/token-storage';

import userAPI from '../api/userAPI';

import useUserStore from './useUserStore';

const initAuth = async () => {
  try {
    const token = tokenStorage.get('job_token');
    if (!token) {throw new Error();}

    const user = await userAPI.getMe(token);

    useUserStore.getState().setUser(user);
  } catch {
    useUserStore.getState().clearUser();
  }
};

export default initAuth;
