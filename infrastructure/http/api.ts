import axios from "axios";
import { TokenStores } from "@/infrastructure/auth/TokenStores";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = TokenStores.accessToken.get();
 
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err?.response?.status === 401) {
      TokenStores.accessToken.clear();
      // Redirigir a login
    }
    return Promise.reject(err);
  }
);
