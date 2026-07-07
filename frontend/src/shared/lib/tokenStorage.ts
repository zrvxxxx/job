export const tokenStorage = {
  save(token: string) {
    try {
      localStorage.setItem('job_token', token);

      return true;
    } catch {
      return false;
    }
  },

  get(tokenName: string = 'job_token') {
    return localStorage.getItem(tokenName);
  },

  has(tokenName: string) {
    return localStorage.getItem(tokenName) ? true : false;
  },
};

export default tokenStorage;
