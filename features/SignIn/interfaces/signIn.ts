export interface SignInPayload {
  identifier: string;
  password: string;
};

export interface SignInFormValues {
  identifier: string;
  password: string;
};

export interface SignInResponse {
  success: boolean;
  message?: string;
  user_id?: string;
  access_token?: string;
  requires_password_change?: boolean;
  name?: string;
};