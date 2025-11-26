import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import { Mutex } from "async-mutex";
import type { RootState } from "@/store/store";
import apiPaths, { API_URL } from "./paths";

// Create a mutex for token refresh
const mutex = new Mutex();

// Base query without authentication
export const baseQuery = fetchBaseQuery({
  baseUrl: API_URL,
});

// Base query with authentication
export const authBaseQuery = fetchBaseQuery({
  baseUrl: API_URL,
  prepareHeaders: (headers, { getState }) => {
    const state = getState() as RootState;
    const { accessToken } = state.auth;

    if (accessToken) {
      headers.set("authorization", `Bearer ${accessToken}`);
    }

    return headers;
  },
});

// Type for token refresh response
type TRefreshResponse = {
  accessToken: string;
  refreshToken: string;
};

// Base query with automatic token refresh on 401
export const authQueryWithReAuth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  // Wait for any ongoing token refresh
  await mutex.waitForUnlock();

  // Try the request with current token
  let result = await authBaseQuery(args, api, extraOptions);

  // If we get a 401 error, try to refresh the token
  if (result.error?.status === 401) {
    const state = api.getState() as RootState;
    const { refreshToken, accessToken } = state.auth;

    if (refreshToken) {
      // Only one request should refresh token at a time
      if (!mutex.isLocked()) {
        const release = await mutex.acquire();

        try {
          // Try to refresh the token
          const refreshResult = await baseQuery(
            {
              url: apiPaths.auth.refreshToken,
              method: "POST",
              body: { refreshToken, accessToken },
            },
            api,
            extraOptions
          );

          if (refreshResult.data) {
            // Token refresh successful - dispatch action to update tokens
            const data = refreshResult.data as TRefreshResponse;

            // Import dynamically to avoid circular dependency
            const { userDataReceived } = await import("@/store/auth/authSlice");
            api.dispatch(userDataReceived(data));

            // Retry the original request with new token
            result = await authBaseQuery(args, api, extraOptions);
          } else {
            // Token refresh failed - logout user
            const { logout } = await import("@/store/auth/authSlice");
            api.dispatch(logout());
          }
        } finally {
          release();
        }
      } else {
        // Wait for the ongoing refresh to complete
        await mutex.waitForUnlock();
        // Retry the request with the new token
        result = await authBaseQuery(args, api, extraOptions);
      }
    } else {
      // No refresh token available - logout user
      const { logout } = await import("@/store/auth/authSlice");
      api.dispatch(logout());
    }
  }

  return result;
};
