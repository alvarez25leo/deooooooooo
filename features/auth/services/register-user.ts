import axios from "axios";
import { BASE_URL, AXIOS_HEADERS } from "@/common/config/config";
import { RegisterUserDTO, RegisterUserResponse } from "@/features/auth/interfaces/RegisterUser";

export async function registerUser(user: RegisterUserDTO) {
  const { data } = await axios.post(`${BASE_URL}/users/register`, user, {
    headers: AXIOS_HEADERS,
  });
  return data as RegisterUserResponse;
}