// store/authSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  status: false, // or isLoggedIn
  userData: null,
  loading: true, // NEW FLAG
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      state.status = true;
      state.userData = action.payload;
      state.loading = false;
    },
    logout: (state) => {
      state.status = false;
      state.userData = null;
      state.loading = false;
    },
    finishLoading: (state) => {
      state.loading = false;
    }
  },
});

export const { login, logout, finishLoading } = authSlice.actions;
export default authSlice.reducer;
