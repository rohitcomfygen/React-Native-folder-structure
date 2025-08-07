import { isRejectedWithValue } from '@reduxjs/toolkit';
import { showToast } from '../slices/appSlice';
import { clearCredentials } from '../slices/authSlice';

export const apiMiddleware = (store: any) => (next: any) => (action: any) => {
  console.log('apiMiddlewareapiMiddlewareapiMiddleware', store, next, action);
  if (isRejectedWithValue(action)) {
    const { payload } = action;

    if (payload && payload.includes('401')) {
      store.dispatch(clearCredentials());
      store.dispatch(
        showToast({
          message: 'Session expired. Please login again.',
          type: 'error',
        }),
      );
    }

    if (__DEV__) {
      console.error('API Error:', action.type, payload);
    }
  }

  return next(action);
};
