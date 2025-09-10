import { BASE_URL, AXIOS_HEADERS } from "@/common/config/config";
import axios from "axios";
import { SignInPayload, SignInResponse } from "@/features/SignIn/interfaces/signIn";

export async function signIn(payload: SignInPayload) {
  const { data } = await axios.post(
    `${BASE_URL}/auth/login`,
    payload,
    { headers: AXIOS_HEADERS }
  );
  return data as SignInResponse;
}