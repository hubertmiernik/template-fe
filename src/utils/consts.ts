export const PATHS = {
  LOGIN: "/login",
  REGISTER: "/register",
  DASHBOARD: "/dashboard",
  SETTINGS: "/settings",
  PROFILE: "/profile",
  DESIGN_SYSTEM: "/design-system",
  REQUEST_PASSWORD_RESET: "/request-password-reset",
  PASSWORD_RESET: "/reset-password/:token",
  VERIFY_EMAIL: "/verify-email/:token",
} as const;
