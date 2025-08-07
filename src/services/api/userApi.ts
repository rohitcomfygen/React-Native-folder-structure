import { globalApi } from './apiClient';

export const userApi = {
  getProfile: () => globalApi.get('/user/profile'),
  updateProfile: (data: any) => globalApi.put('/user/profile', data),
  uploadAvatar: (formData: any) =>
    globalApi.post('/user/avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  getSettings: () => globalApi.get('/user/settings'),
  updateSettings: (settings: any) => globalApi.put('/user/settings', settings),
};
