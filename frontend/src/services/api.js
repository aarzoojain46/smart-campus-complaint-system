import axios from 'axios';

export const TOKEN_KEY = 'campus_token';

// Shared Axios instance used by every service
const api = axios.create({ baseURL: '/api', timeout: 15000 });

// Attach the login token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// An expired session sends the user back to the login page
api.interceptors.response.use(undefined, (error) => {
  const isLoginAttempt = error.config?.url?.startsWith('/auth/login');
  if (error.response?.status === 401 && !isLoginAttempt) {
    window.dispatchEvent(new Event('session-expired'));
  }
  return Promise.reject(error);
});

export const getErrorMessage = (error) =>
  error.response?.data?.message || 'Cannot reach the server. Is it running?';

export default api;
