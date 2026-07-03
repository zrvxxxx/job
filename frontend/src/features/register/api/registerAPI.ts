import type { Register } from '../model/types';

const registerAPI = {
  async registerUser(registerCredentials: Register) {
    const response = await fetch('/api/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(registerCredentials),
    });
    return await response.json();
  },
};

export default registerAPI;
