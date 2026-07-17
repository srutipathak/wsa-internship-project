import { createSlice } from "@reduxjs/toolkit";

//create initialstate
const initialState = {
  user: null,
  loading: false,
  isAuthenticated: false,
  error: null,
  isUpdated: false,
  message: null,
  success: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    //login/register/load user
    loginRequest: (state) => {
      state.loading = true;
      state.isAuthenticated = false;
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload; //store user data
    },
    loginFail: (state, action) => {
      state.loading = false;
      state.isAuthenticated = false;
      state.user = null;
      state.error = action.payload; //store error message
    },

    //load user fail
    loadUserRequest: (state) => {
      state.loading = true;
      // DON'T set isAuthenticated: false here
    },
    loadUserSuccess: (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload;
    },
    loadUserFail: (state, action) => {
      state.loading = false;
      state.isAuthenticated = false;
      state.user = null;
      state.error = action.payload; //store error message
    },

    //logout
    logoutSuccess: (state) => {
      state.loading = false;
      state.isAuthenticated = false;
      state.user = null;
    },

    //logout failure
    logoutFail: (state, action) => {
      state.error = action.payload; //store error message
    },

    //update profile/password
    updateRequest: (state) => {
      state.loading = true;
    },

    updateSuccess: (state, action) => {
      state.loading = false;
      state.isUpdated = action.payload;
    },

    updateFail: (state, action) => {
      state.loading = false;
      state.error = action.payload; //store error message
    },

    updateReset: (state) => {
      state.isUpdated = false;
    },

    forgotPasswordRequest: (state) => {
      state.loading = true;
    },

    forgotPasswordSuccess: (state, action) => {
      state.loading = false;
      state.message = action.payload;
    },

    forgotPasswordFail: (state, action) => {
      state.loading = false;
      state.error = action.payload; //store error message
    },

    resetPasswordRequest: (state) => {
      state.loading = true;
    },

    resetPasswordSuccess: (state, action) => {
      state.loading = false;
      state.success = action.payload;
    },

    resetPasswordFail: (state, action) => {
      state.loading = false;
      state.error = action.payload; //store error message
    },

    //clear errors
    clearErrors: (state) => {
      state.error = null;
    },
  },
});

export const {
  loginRequest,
  loginSuccess,
  loginFail,
  loadUserRequest,
  loadUserSuccess,
  loadUserFail,
  logoutSuccess,
  logoutFail,
  updateRequest,
  updateSuccess,
  updateFail,
  updateReset,
  forgotPasswordRequest,
  forgotPasswordSuccess,
  forgotPasswordFail,
  resetPasswordRequest,
  resetPasswordSuccess,
  resetPasswordFail,
  clearErrors,
} = userSlice.actions;

export default userSlice.reducer;
