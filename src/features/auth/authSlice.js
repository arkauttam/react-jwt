import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  accessToken: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { user, access } = action.payload || {};
      state.user = user || null;
      state.accessToken = access || null;
      state.isAuthenticated = Boolean(access);
    },
    clearAuth: () => initialState,
  },
});

export const { setCredentials, clearAuth } = authSlice.actions;
export default authSlice.reducer;
