import axios from "axios";
import { TokenStoreImpl } from "@/infrastructure/auth/TokenStoreImpl";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL, // ej: https://api.tuapp.com
});

api.interceptors.request.use((config) => {
  const token = TokenStoreImpl.get();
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
      TokenStoreImpl.clear();
      // opcional: redirigir a login/modal, emitir un evento, etc.
    }
    return Promise.reject(err);
  }
);
