export const CookiesKey = {
  AccessToken: "access_token",
  PasswordResetToken: "temporal_token",
} as const;
export type CookiesKey = typeof CookiesKey[keyof typeof CookiesKey];