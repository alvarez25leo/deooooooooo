import axios from "axios";
import { api } from "@/infrastructure/http/api";
import { BASE_URL, AXIOS_HEADERS } from "@/common/config/config";
import { TokenStoreImpl } from "@/infrastructure/auth/TokenStoreImpl";
import { SignInPayload, SignInResponse } from "@/features/SignIn/interfaces/signIn";
import { ChangePasswordPayload, ChangePasswordResponse } from "@/features/ResetPassword/interfaces/changePassword";
import { ForgotPasswordPayload, ForgotPasswordResponse } from "@/features/ResetPassword/interfaces/forgotPassword";

export async function signInService(payload: SignInPayload) {
  const { data } = await axios.post(
    `${BASE_URL}/auth/login`,
    payload,
    { headers: AXIOS_HEADERS }
  );
  console.log("signInService - data:", data?.access_token);
  if (data?.access_token) TokenStoreImpl.set(data.access_token); // guarda el access-token
  return data as SignInResponse;
}

export async function changePasswordService(payload: ChangePasswordPayload) {
  // NO headers aquí, NO BASE_URL aquí
  const { data } = await api.post<ChangePasswordResponse>(
    "/auth/change-password",
    payload
  );
  return data;
}

export async function forgotPasswordService(payload: ForgotPasswordPayload) {
  const { data } = await axios.post(
    `${BASE_URL}/auth/forgot-password`,
    payload,
    { headers: AXIOS_HEADERS }
  );
  return data as ForgotPasswordResponse;
}