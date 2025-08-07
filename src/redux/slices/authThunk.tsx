import { createAsyncThunk } from '@reduxjs/toolkit';
import { authApi } from '../../services/api';
import { Strings } from '../../utils';
import { showMessage, storage } from '../../utils/globalFunctions';

// --- Types ---
interface User {
  id: string;
  name: string;
  email: string;
  // Add more user fields as needed
}

interface Credentials {
  email: string;
  password: string;
}

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  // Add more fields if required
}

interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

export const loginUser = createAsyncThunk<
  AuthResponse,
  Credentials,
  { rejectValue: string }
>('auth/loginUser', async (credentials, { rejectWithValue }) => {
  try {
    const response = await authApi.login(credentials);
    const { user, token, refreshToken } = response.data;

    await storage.setItem('token', token);
    await storage.setItem('refreshToken', refreshToken);
    await storage.setItem('user', user);

    showMessage(Strings.loginSuccess, 'success');
    return { user, token, refreshToken };
  } catch (error: any) {
    showMessage(error.message, 'error');
    return rejectWithValue(error.message);
  }
});

export const registerUser = createAsyncThunk<
  AuthResponse,
  RegisterPayload,
  { rejectValue: string }
>('auth/registerUser', async (userData, { rejectWithValue }) => {
  try {
    const response = await authApi.register(userData);
    const { user, token, refreshToken } = response.data;

    await storage.setItem('token', token);
    await storage.setItem('refreshToken', refreshToken);
    await storage.setItem('user', user);

    showMessage(Strings.signupSuccess, 'success');
    return { user, token, refreshToken };
  } catch (error: any) {
    showMessage(error.message, 'error');
    return rejectWithValue(error.message);
  }
});

export const logoutUser = createAsyncThunk<
  boolean,
  void,
  { rejectValue: string }
>('auth/logoutUser', async (_, { rejectWithValue }) => {
  try {
    await authApi.logout();
    await storage.clear();
    return true;
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

module.exports = {
  logoutUser,
  registerUser,
  loginUser,
};
