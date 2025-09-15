export interface ChangePasswordPayload {
  new_password: string;
  confirm_password: string;
  reset_token?: string;
};

export interface ChangePasswordResponse {
  success: boolean;
  message?: string;
};