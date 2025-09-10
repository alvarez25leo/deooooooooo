export interface ChangePasswordPayload {
  new_password: string;
  confirm_password: string;
  token?: string;
};

export interface ChangePasswordResponse {
  success: boolean;
  message?: string;
};