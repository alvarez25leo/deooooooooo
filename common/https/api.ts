// core/http/api.ts
import axios, { AxiosError, AxiosInstance, AxiosRequestConfig } from "axios";
import qs from "qs";

export class ApiError extends Error {
  status?: number;
  data?: unknown;
  constructor(message: string, status?: number, data?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

const baseURL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://core.vocaria.pe/api/v1";

export const api: AxiosInstance = axios.create({
  baseURL,
  timeout: 15000,
  withCredentials: false,
  headers: {
    Accept: "application/json",
    "X-App-Name": process.env.NEXT_PUBLIC_APP_NAME ?? "Vocaria",
    "X-App-Version": process.env.NEXT_PUBLIC_APP_VERSION ?? "0.0.1",
  },
  paramsSerializer: {
    serialize: (params) =>
      qs.stringify(params, { arrayFormat: "repeat", skipNulls: true }),
  },
});

export function setAuthToken(token?: string) {
  if (token) api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  else delete api.defaults.headers.common["Authorization"];
}

api.interceptors.request.use((config) => {
  if (
    config.data &&
    !(config.data instanceof FormData) &&
    config.headers &&
    !config.headers["Content-Type"]
  ) {
    config.headers["Content-Type"] = "application/json";
  }

  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err: AxiosError) => {
    const status = err.response?.status;
    const data = err.response?.data as any;
    const message =
      (data && typeof data === "object" && "message" in data && data.message) ||
      err.message ||
      "Request failed";

    throw new ApiError(message, status, data);
  },
);

export async function getJSON<T = unknown>(
  url: string,
  config?: AxiosRequestConfig,
): Promise<T> {
  // Si la URL empieza con /api/, usar axios directamente sin baseURL
  if (url.startsWith('/api/')) {
    const res = await axios.get<T>(url, {
      ...config,
      headers: {
        ...config?.headers,
        'Content-Type': 'application/json',
      },
    });
    return res.data;
  }
  
  const res = await api.get<T>(url, config);
  return res.data;
}

export async function postJSON<T = unknown, B = unknown>(
  url: string,
  body?: B,
  config?: AxiosRequestConfig,
): Promise<T> {
  // Si la URL empieza con /api/, usar axios directamente sin baseURL
  if (url.startsWith('/api/')) {
    const res = await axios.post<T>(url, body, {
      ...config,
      headers: {
        ...config?.headers,
        'Content-Type': 'application/json',
      },
    });
    return res.data;
  }
  
  const res = await api.post<T>(url, body, config);
  return res.data;
}

export async function putJSON<T = unknown, B = unknown>(
  url: string,
  body?: B,
  config?: AxiosRequestConfig,
): Promise<T> {
  const res = await api.put<T>(url, body, config);

  return res.data;
}

export async function delJSON<T = unknown>(
  url: string,
  config?: AxiosRequestConfig,
): Promise<T> {
  // Si la URL empieza con /api/, usar axios directamente sin baseURL
  if (url.startsWith('/api/')) {
    const res = await axios.delete<T>(url, {
      ...config,
      headers: {
        ...config?.headers,
        'Content-Type': 'application/json',
      },
    });
    return res.data;
  }
  
  const res = await api.delete<T>(url, config);

  return res.data;
}
