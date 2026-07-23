import type { LoginCredentials } from "@/features/loginUser/model/types";
import type { UserRegister } from "@/features/registerUser/model/types";

const userAPI = {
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
