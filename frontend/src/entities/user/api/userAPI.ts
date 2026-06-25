import type { User } from '../model/types';

const userAPI = {
  async getMe(token: string) {
    const response = await fetch('/api/auth/me', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return await response.json();
  },
};

export default userAPI;
