import type { RegisterCredentials } from '../model/types';

const registerAPI = {
  async registerUser(registerCredentials: RegisterCredentials) {
    const response = await fetch('/api/user', {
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
