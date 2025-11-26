export type TUser = {
  id: string;
  email: string;
  name: string;
};

export type TAuthState = {
  accessToken: string | null;
  refreshToken: string | null;
  user: TUser | null;
  isLoggingIn: boolean;
};
