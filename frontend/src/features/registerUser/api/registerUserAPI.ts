import type { UserRegister } from '../model/types';

const registerUserAPI = {
  async register(registerData: UserRegister) {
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
