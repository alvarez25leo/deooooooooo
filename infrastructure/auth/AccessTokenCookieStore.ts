"use client";
import type { TokenStore } from "@/core/auth/TokenStore";
import { CookiesClient } from "@/infrastructure/cookies/cookies.client";
import { CookiesKey } from "@/infrastructure/cookies/cookie-keys";

export const AccessTokenCookieStore: TokenStore = {
  set(token) {
    if (!token) CookiesClient.remove(CookiesKey.AccessToken);
    else CookiesClient.set(CookiesKey.AccessToken, token, { 
      minutes: 60 * 24 * 30 // 30 days
     });
  },
  get() {
    return CookiesClient.get(CookiesKey.AccessToken);
  },
  clear() {
    CookiesClient.remove(CookiesKey.AccessToken);
  },
};