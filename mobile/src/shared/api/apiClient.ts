const API_URL = process.env.EXPO_PUBLIC_API_URL

const apiClient = async (
  path: string,
  options?: RequestInit,
) => {
  return fetch(`${API_URL}${path}`, options);
};

export default apiClient