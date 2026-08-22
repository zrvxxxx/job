import * as SecureStore from 'expo-secure-store';

export const tokenStore = {
  async save(token: string, tokenName = 'job_token'): Promise<boolean> {
    try {
      await SecureStore.setItemAsync(tokenName, token);
      return true;
    } catch {
      return false;
    }
  },

  async get(tokenName = 'job_token'): Promise<string | null> {
    try {
      const token = await SecureStore.getItemAsync(tokenName);
      return token;
    } catch {
      return null;
    }
  },

  async has(tokenName = 'job_token'): Promise<boolean> {
    try {
      const token = await SecureStore.getItemAsync(tokenName);
      return token ? true : false;
    } catch {
      return false;
    }
  },

  async remove(tokenName = 'job_token'): Promise<boolean> {
    try {
      await SecureStore.deleteItemAsync(tokenName);
      return true;
    } catch {
      return false;
    }
  },
};

export default tokenStore;
