import axios, { AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';
import { store } from '../../redux/store';
import { clearCredentials } from '../../redux/slices/authSlice';
import { setGlobalLoading } from '../../redux/slices/appSlice';
import { storage } from '../../utils/globalFunctions';

const BASE_URL = __DEV__
  ? 'http://localhost:3000/api'
  : 'https://your-production-api.com/api';

// Extend AxiosRequestConfig to include custom field
interface CustomAxiosRequestConfig extends AxiosRequestConfig {
  showGlobalLoading?: boolean;
  _retry?: boolean;
}

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request Interceptor
apiClient.interceptors.request.use(
  async (config: any) => {
    const state = store.getState();
    let token = state.auth.token;

    if (!token) {
      token = await storage.getItem('token');
    }

    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      };
    }

    if (config.showGlobalLoading) {
      store.dispatch(setGlobalLoading(true));
    }

    if (__DEV__) {
      console.log('🚀 API Request:', config.method?.toUpperCase(), config.url);
    }

    return config;
  },
  error => {
    store.dispatch(setGlobalLoading(false));
    return Promise.reject(error);
  },
);

// Response Interceptor
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    store.dispatch(setGlobalLoading(false));

    if (__DEV__) {
      console.log('✅ API Response:', response.status, response.config.url);
    }

    return response;
  },
  async (error: AxiosError) => {
    store.dispatch(setGlobalLoading(false));

    const originalRequest = error.config as CustomAxiosRequestConfig;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      store.dispatch(clearCredentials());
      await storage.clear();
    }

    if (__DEV__) {
      console.error('❌ API Error:', error.response?.status, error.config?.url);
    }

    const errorMessage =
      (error.response?.data as any)?.message ||
      error.message ||
      'Something went wrong';

    return Promise.reject(new Error(errorMessage));
  },
);

// Global API methods
export const globalApi = {
  get: <T = any>(url: string, config?: CustomAxiosRequestConfig) =>
    apiClient.get<T>(url, config),

  post: <T = any>(url: string, data?: any, config?: CustomAxiosRequestConfig) =>
    apiClient.post<T>(url, data, config),

  put: <T = any>(url: string, data?: any, config?: CustomAxiosRequestConfig) =>
    apiClient.put<T>(url, data, config),

  patch: <T = any>(
    url: string,
    data?: any,
    config?: CustomAxiosRequestConfig,
  ) => apiClient.patch<T>(url, data, config),

  delete: <T = any>(url: string, config?: CustomAxiosRequestConfig) =>
    apiClient.delete<T>(url, config),
};
