//dispatch + call API => update state based on success or failure

import api from "../../utils/api";
import {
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
} from "../slices/userSlice";

import { clearCart } from "../slices/cartSlice";

//login
export const login = (email, password) => async (dispatch) => {
  try {
    dispatch(loginRequest());
    const { data } = await api.post("/v1/users/login", {
      email,
      password,
    });
    dispatch(loginSuccess(data.data.user));
  } catch (error) {
    dispatch(loginFail("Login Failed"));
  }
};

//register
export const register = (userData) => async (dispatch) => {
  try {
    dispatch(loginRequest());

    const { data } = await api.post("/v1/users/signup", userData, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    dispatch(loginSuccess(data.data.user));
  } catch (error) {
    dispatch(loginFail(error.response?.data?.message));
  }
};

//load user
export const loadUser = () => async (dispatch) => {
  try {
    dispatch(loadUserRequest());

    const { data } = await api.get("/v1/users/me");

    dispatch(loadUserSuccess(data.user));
  } catch (error) {
      dispatch(loadUserFail(error.response?.data?.message));
    }
};

//update profile
export const updateProfile = (userData) => async (dispatch) => {
  try {
    dispatch(updateRequest());
    const { data } = await api.put("/v1/users/me/update", userData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    dispatch(updateSuccess(data.success));
  } catch (error) {
    dispatch(updateFail(error.response?.data?.message));
  }
};

//logout
export const logout = () => async (dispatch) => {
  try {
    await api.get("/v1/users/logout");
    dispatch(clearCart());
    dispatch(clearErrors());
    dispatch(logoutSuccess());
    dispatch(loadUserFail(null));
  } catch (error) {
    dispatch(logoutFail(error.response?.data?.message));
  }
};

//forgot password
export const forgotPassword = (email) => async (dispatch) => {
  try {
    dispatch(forgotPasswordRequest());
    const { data } = await api.post(
      "/v1/users/forgotPassword",
      { email },
      {
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    dispatch(forgotPasswordSuccess(data.message));
  } catch (error) {
    dispatch(forgotPasswordFail(error.response?.data?.message));
  }
};

//reset password
export const resetPassword = (token, passwords) => async (dispatch) => {
  try {
    dispatch(resetPasswordRequest());
    const { data } = await api.patch(
      `/v1/users/resetPassword/${token}`,
      passwords,
      {
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    dispatch(resetPasswordSuccess(data.success));
  } catch (error) {
    dispatch(resetPasswordFail(error.response?.data?.message));
  }
};
