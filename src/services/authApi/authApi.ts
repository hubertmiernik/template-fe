import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import apiPaths, { API_URL } from "../paths";
import type {
  TLoginRequest,
  TLoginResponse,
  TRegisterRequest,
  TRegisterResponse,
  TResponseSuccess,
  TVerifyEmailResponse,
  TResetPasswordRequest,
  TResetPasswordResponse,
  TPasswordResetRequest,
  TPasswordResetResponse,
} from "./types";

// Tags for cache invalidation
export const ETags = {
  LOGIN: "login",
  REGISTER: "register",
  LOGOUT: "logout",
  VERIFY_EMAIL: "verify-email",
  RESET_PASSWORD: "reset-password",
  PASSWORD_RESET: "password-reset",
} as const;

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({ baseUrl: `${API_URL}/api/` }),
  tagTypes: Object.values(ETags),
  endpoints: (builder) => ({
    // Login endpoint
    postLogin: builder.mutation<TLoginResponse, TLoginRequest>({
      query: (body) => ({
        method: "POST",
        url: apiPaths.auth.login,
        body,
      }),
      invalidatesTags: [ETags.LOGIN],
    }),

    // Register endpoint
    postRegister: builder.mutation<TRegisterResponse, TRegisterRequest>({
      query: (body) => ({
        method: "POST",
        url: apiPaths.auth.register,
        body,
      }),
      invalidatesTags: [ETags.REGISTER],
    }),

    // Logout endpoint
    postLogout: builder.mutation<TResponseSuccess, void>({
      query: () => ({
        method: "POST",
        url: apiPaths.auth.logout,
      }),
      invalidatesTags: [ETags.LOGOUT],
    }),

    // Email verification endpoint
    getVerifyEmail: builder.query<TVerifyEmailResponse, string>({
      query: (token) => ({
        method: "GET",
        url: apiPaths.auth.verifyEmail(token),
      }),
      providesTags: [ETags.VERIFY_EMAIL],
    }),

    // Request password reset endpoint
    postRequestPasswordReset: builder.mutation<
      TResetPasswordResponse,
      TResetPasswordRequest
    >({
      query: (body) => ({
        method: "POST",
        url: apiPaths.auth.requestPasswordReset,
        body,
      }),
      invalidatesTags: [ETags.RESET_PASSWORD],
    }),

    // Complete password reset endpoint
    postPasswordReset: builder.mutation<
      TPasswordResetResponse,
      TPasswordResetRequest
    >({
      query: (body) => ({
        method: "POST",
        url: apiPaths.auth.resetPassword,
        body,
      }),
      invalidatesTags: [ETags.PASSWORD_RESET],
    }),
  }),
});

// Export hooks for usage in functional components
export const {
  usePostLoginMutation,
  usePostRegisterMutation,
  usePostLogoutMutation,
  useLazyGetVerifyEmailQuery,
  usePostRequestPasswordResetMutation,
  usePostPasswordResetMutation,
} = authApi;
