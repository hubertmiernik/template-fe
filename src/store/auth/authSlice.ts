import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { TAuthState, TUser } from "./types";
import type { RootState } from "../store";
import { authApi } from "@/services/authApi/authApi";
import type { AppDispatch } from "../store";
import type { TLoginResponse } from "@/services/authApi/types";

const initialState: TAuthState = {
  accessToken: null,
  refreshToken: null,
  user: null,
  isLoggingIn: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Action for token refresh
    userDataReceived: (
      state,
      { payload }: PayloadAction<TLoginResponse>
    ) => {
      state.accessToken = payload.accessToken;
      state.refreshToken = payload.refreshToken;
    },
    // Clear auth state
    clearState: (state) => {
      state.accessToken = null;
      state.refreshToken = null;
      state.user = null;
      state.isLoggingIn = false;
    },
    setUser: (state, { payload }: PayloadAction<TUser | null>) => {
      state.user = payload;
    },
    setIsLoggingIn: (state, { payload }: PayloadAction<boolean>) => {
      state.isLoggingIn = payload;
    },
  },
  extraReducers: (builder) => {
    // Handle successful login from authApi
    builder.addMatcher(
      authApi.endpoints.postLogin.matchFulfilled,
      (state, { payload }) => {
        state.accessToken = payload.accessToken;
        state.refreshToken = payload.refreshToken;
      }
    );
  },
});

export const authReducerPath = authSlice.name;

export const { userDataReceived, clearState, setUser, setIsLoggingIn } =
  authSlice.actions;

// Logout thunk - clears auth state and API cache
export const logout = () => (dispatch: AppDispatch) => {
  dispatch(clearState());
  dispatch(authApi.util.resetApiState());

  // Attempt to call logout endpoint (ignore errors)
  dispatch(authApi.endpoints.postLogout.initiate()).catch(() => {
    // Ignore logout API errors
  });
};

// Selectors
export const isAuthorized = (state: RootState) => {
  return state.auth.accessToken !== null && !state.auth.isLoggingIn;
};

export const selectUser = (state: RootState) => state.auth.user;

export default authSlice.reducer;
