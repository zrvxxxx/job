import type { RegisterUserData } from '../model/types';

const registerAPI = {
  async registerUser(data: RegisterUserData) {
    const response = await fetch('api/register/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return await response.json();
  },
};

export default registerAPI;
