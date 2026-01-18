import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import { ApiError } from '@/types';

const BASE_URL = import.meta.env.VITE_API_URL || '/api/v1';

const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 60000, // 60 seconds for long operations
});

// Request Interceptor
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Log request for debugging
    console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error: AxiosError) => {
    console.error('[API Request Error]', error);
    return Promise.reject(error);
  }
);

// Response Interceptor
api.interceptors.response.use(
  (response: AxiosResponse) => {
    console.log(`[API Response] ${response.status} ${response.config.url}`);
    return response;
  },
  (error: AxiosError<ApiError>) => {
    console.error('[API Response Error]', error);

    // Handle specific error cases
    if (error.response) {
      // Server responded with error status
      const apiError: ApiError = error.response.data || {
        status: error.response.status,
        error: 'UNKNOWN_ERROR',
        message: error.message,
        timestamp: new Date().toISOString(),
      };

      // You can add global error handling here
      // For example, redirect to login on 401
      if (error.response.status === 401) {
        console.warn('Unauthorized access');
        // window.location.href = '/login';
      }

      return Promise.reject(apiError);
    } else if (error.request) {
      // Request was made but no response
      const networkError: ApiError = {
        status: 0,
        error: 'NETWORK_ERROR',
        message: 'Não foi possível conectar ao servidor',
        timestamp: new Date().toISOString(),
      };
      return Promise.reject(networkError);
    } else {
      // Something else happened
      const unknownError: ApiError = {
        status: 0,
        error: 'UNKNOWN_ERROR',
        message: error.message,
        timestamp: new Date().toISOString(),
      };
      return Promise.reject(unknownError);
    }
  }
);

export default api;
