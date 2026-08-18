import type { UserRegister } from '@/features/registerUser/model/types';
import { LoginCredentials } from '@/pages/userLoginPage/model/types';
import apiClient from '@/shared/api/apiClient';

const userAPI = {
  async register(registerData: UserRegister) {
    const response = await apiClient('/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(registerData),
    })
    return await response.json();
  },

  async login(loginCredentials: LoginCredentials) {
    const response = await apiClient('/auth', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(loginCredentials),
    });
    return await response.json();
  },
  
  async getMe(token: string) {
    const response = await apiClient('/auth/me', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return await response.json();
  },
};

export default userAPI;
