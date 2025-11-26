// Login types
export type TLoginRequest = {
  email: string;
  password: string;
};

export type TLoginResponse = {
  accessToken: string;
  refreshToken: string;
};

// Register types
export type TRegisterRequest = {
  email: string;
  password: string;
};

export type TRegisterResponse = {
  success: boolean;
  message?: string;
};

// Generic response types
export type TResponseSuccess = {
  success: boolean;
  message?: string;
};

// Email verification types
export type TVerifyEmailResponse = {
  success: boolean;
  message?: string;
};

// Password reset types
export type TResetPasswordRequest = {
  email: string;
};

export type TResetPasswordResponse = {
  success: boolean;
  message: string;
};

export type TPasswordResetRequest = {
  token: string;
  newPassword: string;
};

export type TPasswordResetResponse = {
  success: boolean;
  message?: string;
};

// User types
export type TUserMe = {
  id: string;
  email: string;
  name: string;
  createdAt?: string;
  updatedAt?: string;
};
