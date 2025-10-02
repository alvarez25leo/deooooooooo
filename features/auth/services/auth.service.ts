import axios from "axios";

import { api } from "@/infrastructure/http/api";
import { BASE_URL, AXIOS_HEADERS } from "@/common/config/config";
import { TokenStores } from "@/infrastructure/auth/TokenStores";
import {
  SignInPayload,
  SignInResponse,
} from "@/features/SignIn/interfaces/signIn";
import {
  ChangePasswordPayload,
  ChangePasswordResponse,
} from "@/features/ResetPassword/interfaces/changePassword";
import {
  ForgotPasswordPayload,
  ForgotPasswordResponse,
} from "@/features/ResetPassword/interfaces/forgotPassword";
import {
  ChangePasswordWithCurrentPayload,
  ChangePasswordWithCurrentResponse,
} from "@/features/settings/interfaces/changePasswordWithCurrent";

export async function signInService(payload: SignInPayload) {
  const { data } = await axios.post(`${BASE_URL}/auth/login`, payload, {
    headers: AXIOS_HEADERS,
  });

  console.log("signInService - data:", data?.access_token);
  if (data?.access_token) TokenStores.accessToken.set(data.access_token); // guarda el access-token

  return data as SignInResponse;
}

export async function changePasswordService(payload: ChangePasswordPayload) {
  const { data } = await api.post<ChangePasswordResponse>(
    "/auth/change-password",
    payload,
  );

  return data;
}

export async function forgotPasswordService(payload: ForgotPasswordPayload) {
  const { data } = await axios.post(
    `${BASE_URL}/auth/forgot-password`,
    payload,
    { headers: AXIOS_HEADERS },
  );

  return data as ForgotPasswordResponse;
}

export async function changePasswordWithCurrentService(
  payload: ChangePasswordWithCurrentPayload,
) {
  const { data } = await api.post<ChangePasswordWithCurrentResponse>(
    "/auth/change-password-with-current",
    payload,
  );

  return data;
}
