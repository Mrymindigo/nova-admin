import axios from 'axios';
import { clearToken, loadToken } from '../../storage/authStorage';
import { RoutePath } from '../../types/Enums/RoutePath';
import { AUTH_LOGIN_PATH } from '../constants/api';
import { ApiError } from './apiError';

export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// add token to header
axiosInstance.interceptors.request.use((config) => {
  const token = loadToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status ?? null;
      const isLoginRequest = error.config?.url === AUTH_LOGIN_PATH;

      // unvalid token
      if (status === 401 && !isLoginRequest) {
        clearToken();
        window.location.assign(RoutePath.Login);
      }

      return Promise.reject(new ApiError(error.message, status));
    }

    return Promise.reject(error);
  },
);