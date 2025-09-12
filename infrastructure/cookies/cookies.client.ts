"use client";
import Cookies from "js-cookie";
import { CookiesKey } from "./cookie-keys";

const COOKIE_DEFAULTS = { secure: true, sameSite: "lax" as const, path: "/" };
const minutesToDays = (m: number) => m / 1440;

export const CookiesClient = {
  get(key: CookiesKey) {
    return Cookies.get(key) ?? null;
  },
  set(key: CookiesKey, value: string, opts?: { minutes?: number }) {
    const minutes = opts?.minutes ?? 10; // TTL corto 5–10 min recomendado
    Cookies.set(key, value, { ...COOKIE_DEFAULTS, expires: minutesToDays(minutes) });
  },
  remove(key: CookiesKey) {
    Cookies.remove(key, { path: "/" });
  },
  clear(keys: CookiesKey[]) {
    keys.forEach((k) => Cookies.remove(k, { path: "/" }));
  },
};