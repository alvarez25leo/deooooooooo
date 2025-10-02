export interface ChangePasswordWithCurrentPayload {
  current_password: string;
  new_password: string;
}

export interface ChangePasswordWithCurrentResponse {
  success: boolean;
  message: string;
}
