import axios from 'axios';

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3001',
  headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      (error.response?.data as { message?: string })?.message ?? error.message;
    const status: number = error.response?.status ?? 500;
    return Promise.reject({ message, status });
  }
);
