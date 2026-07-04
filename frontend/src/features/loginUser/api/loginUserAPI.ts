import type { LoginCredentials } from '../model/types';

const loginUserAPI = {
  async login(loginCredentials: LoginCredentials) {
    const response = await fetch('/api/auth', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(loginCredentials),
    });
    return await response.json();
  },
};

export default loginUserAPI;
