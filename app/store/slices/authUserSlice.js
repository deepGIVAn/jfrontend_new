import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  userId: null,
  name: null,
  email: null,
  phone: null,
  role: null,
  token: null,
  isAuthenticated: false,
};

const authUserSlice = createSlice({
  name: 'authUser',
  initialState,
  reducers: {
    login: (state, action) => {
      const { userId, name, email, phone, role, token } = action.payload;
      
      state.userId = userId;
      state.name = name;
      state.email = email;
      state.phone = phone;
      state.role = role;
      state.token = token;
      state.isAuthenticated = true;
    },
    
    logout: (state) => {
      // Reset to initial state
      Object.assign(state, initialState);
    },
    
    updateProfile: (state, action) => {
      const { name, email, phone } = action.payload;
      
      if (name) state.name = name;
      if (email) state.email = email;
      if (phone) state.phone = phone;
    },
    
    updateToken: (state, action) => {
      state.token = action.payload;
    },
    
    updateRole: (state, action) => {
      state.role = action.payload;
    }
  }
});

// Export actions
export const { login, logout, updateProfile, updateToken, updateRole } = authUserSlice.actions;

// Export selectors
export const selectAuthUser = (state) => state.authUser;
export const selectIsAuthenticated = (state) => state.authUser.isAuthenticated;
export const selectUserRole = (state) => state.authUser.role;
export const selectUserToken = (state) => state.authUser.token;

export default authUserSlice.reducer;
