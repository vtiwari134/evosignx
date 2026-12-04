
import axiosInstance from "../services/axiosInstance";

/* ===========================
   LOGIN
=========================== */

export const loginUser = async (data) => {
  const response = await axiosInstance.post(
    "/auth/login",
    data
  );

  return response.data;
};

/* ===========================
   LOGOUT
=========================== */

export const logoutUser = async () => {
  const response = await axiosInstance.post(
    "/auth/logout"
  );

  return response.data;
};

/* ===========================
   REFRESH TOKEN
=========================== */

export const refreshToken = async (
  refresh_token
) => {
  const response = await axiosInstance.post(
    "/auth/refresh",
    {
      refresh_token,
    }
  );

  return response.data;
};

/* ===========================
   FORGOT PASSWORD
=========================== */

export const forgotPassword = async (
  email
) => {
  const response = await axiosInstance.post(
    "/auth/password-reset/request",
    {
      email,
    }
  );

  return response.data;
};

/* ===========================
   RESET PASSWORD
=========================== */

export const resetPassword = async (
  token,
  newPassword
) => {
  const response = await axiosInstance.post(
    "/auth/password-reset/confirm",
    {
      token,
      new_password: newPassword,
    }
  );

  return response.data;
};

/* ===========================
   CHANGE PASSWORD
=========================== */

export const changePassword = async (
  currentPassword,
  newPassword
) => {
  const response = await axiosInstance.post(
    "/auth/change-password",
    {
      current_password: currentPassword,
      new_password: newPassword,
    }
  );

  return response.data;
};

/* ===========================
   GET PROFILE
=========================== */

export const getProfile = async () => {
  const response = await axiosInstance.get(
    "/auth/me"
  );

  console.log("PROFILE RESPONSE:", response.data);

  return response.data;
};

/* ===========================
   CREATE USER
=========================== */

export const createUser = async (
  userData
) => {
  const response = await axiosInstance.post(
    "/users",
    userData
  );

  return response.data;
};