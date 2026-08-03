export const tokenStorage = {
  save(token: string, tokenName = 'job_token') {
    try {
      localStorage.setItem(tokenName, token);

      return true;
    } catch {
      return false;
    }
  },

  get(tokenName = 'job_token') {
    return localStorage.getItem(tokenName);
  },

  has(tokenName = 'job_token') {
    return localStorage.getItem(tokenName) ? true : false;
  },
};

export default tokenStorage;
