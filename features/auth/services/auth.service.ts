import { BASE_URL, AXIOS_HEADERS } from "@/common/config/config";
import axios from "axios";
import { SignInPayload, SignInResponse } from "@/features/SignIn/interfaces/signIn";
import { ChangePasswordPayload, ChangePasswordResponse } from "@/features/ResetPassword/interfaces/changePassword";

export async function signInService(payload: SignInPayload) {
  const { data } = await axios.post(
    `${BASE_URL}/auth/login`,
    payload,
    { headers: AXIOS_HEADERS }
  );
  return data as SignInResponse;
}

export async function changePasswordService(payload: ChangePasswordPayload) {
  const { data } = await axios.post(
    `${BASE_URL}/auth/change-password`,
    payload,
    { headers: AXIOS_HEADERS }
  );
  return data as ChangePasswordResponse;
}