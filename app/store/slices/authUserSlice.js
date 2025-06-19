import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  userId: null,
  name: null,
  email: null,
  phone: null,
  role: null,
  profilePhoto: null,
  business: null,
  isAuthenticated: false,
};

const authUserSlice = createSlice({
  name: 'authUser',
  initialState,
  reducers: {
    login: (state, action) => {
      const { userId, name, email, phone, role, token, profilePhoto, business } = action.payload;
      
      if (userId) state.userId = userId;
      if (name) state.name = name;
      if (email) state.email = email;
      if (phone) state.phone = phone;
      if (role) state.role = role;
      if (token) state.token = token;
      if (profilePhoto) state.profilePhoto = profilePhoto;
      if (business) state.business = business;
      state.isAuthenticated = true;
    },
    
    logout: (state) => {
      // Reset to initial state
      Object.assign(state, initialState);
    },
    
    updateProfileRed: (state, action) => {
      const { name, email, phone, profilePhoto, business } = action.payload;
      
      if (name) state.name = name;
      if (email) state.email = email;
      if (phone) state.phone = phone;
      if (profilePhoto) state.profilePhoto = profilePhoto;
      if (business) state.business = business;
    },

  }
});

// Export actions
export const { login, logout, updateProfileRed } = authUserSlice.actions;

// Export selectors
export const selectAuthUser = (state) => state.authUser;
export const selectIsAuthenticated = (state) => state.authUser.isAuthenticated;

export default authUserSlice.reducer;
