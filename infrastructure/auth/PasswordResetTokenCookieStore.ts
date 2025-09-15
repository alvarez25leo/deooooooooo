"use client";
import type { TokenStore } from "@/core/auth/TokenStore";
import { CookiesClient } from "@/infrastructure/cookies/cookies.client";
import { CookiesKey } from "@/infrastructure/cookies/cookie-keys";

export const PasswordResetTokenCookieStore: TokenStore = {
  set(token) {
    if (!token) CookiesClient.remove(CookiesKey.PasswordResetToken);
    else CookiesClient.set(CookiesKey.PasswordResetToken, token, { minutes: 15 });
  },
  get() {
    return CookiesClient.get(CookiesKey.PasswordResetToken);
  },
  clear() {
    CookiesClient.remove(CookiesKey.PasswordResetToken);
  },
};
