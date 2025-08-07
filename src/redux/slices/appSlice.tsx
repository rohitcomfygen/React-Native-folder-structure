import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isOnline: true,
  isLoading: false,
  toast: {
    visible: false,
    message: '',
    type: 'info',
  },
};

export const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setOnlineStatus: (state, action) => {
      state.isOnline = action.payload;
    },
    setGlobalLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    showToast: (state, action) => {
      const { message, type = 'info' } = action.payload;
      state.toast = { visible: true, message, type };
    },
    hideToast: state => {
      state.toast.visible = false;
    },
  },
});

export const { setOnlineStatus, setGlobalLoading, showToast, hideToast } =
  appSlice.actions;
