export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const apiPaths = {
  auth: {
    login: `${API_URL}/auth/login`,
    refreshToken: `${API_URL}/auth/refresh`,
    logout: `${API_URL}/auth/logout`,
    register: `${API_URL}/auth/register`,
    verifyEmail: (token: string) => `${API_URL}/auth/verify-email/${token}`,
    requestPasswordReset: `${API_URL}/auth/request-password-reset`,
    resetPassword: `${API_URL}/auth/reset-password`,
  },
  user: {
    me: `${API_URL}/user/me`,
  },
};

export default apiPaths;
