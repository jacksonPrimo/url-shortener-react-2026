import axios from 'axios';
import { getAccessToken } from '../services/auth';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});


type ErrorResponse = {
  error: string;
};

export function hadleErrorMessage(e: unknown, defaultMessage: string) {
  if (axios.isAxiosError<ErrorResponse>(e)) {
    return e.response?.data?.error || defaultMessage
  } else {
    return defaultMessage
  }
}