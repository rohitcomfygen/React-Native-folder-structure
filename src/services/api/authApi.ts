import { globalApi } from './apiClient';

export const authApi = {
  login: (credentials: any) => globalApi.post('/auth/login', credentials),
  register: (userData: any) => globalApi.post('/auth/register', userData),
  logout: () => globalApi.post('/auth/logout'),
  refreshToken: (refreshToken: any) =>
    globalApi.post('/auth/refresh', { refreshToken }),
  forgotPassword: (email: any) =>
    globalApi.post('/auth/forgot-password', { email }),
  resetPassword: (data: any) => globalApi.post('/auth/reset-password', data),
  verifyEmail: (token: any) => globalApi.post('/auth/verify-email', { token }),
};
