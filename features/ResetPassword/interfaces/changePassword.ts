export interface ChangePasswordPayload {
  new_password: string;
  confirm_password: string;
};

export interface ChangePasswordResponse {
  success: boolean;
  message?: string;
};