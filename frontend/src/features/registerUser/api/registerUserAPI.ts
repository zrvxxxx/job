import type { Register } from '../model/types';

const registerUserAPI = {
  async registerUser(registerData: Register) {
    const response = await fetch('/api/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(registerData),
    });
    return await response.json();
  },
};

export default registerUserAPI;
