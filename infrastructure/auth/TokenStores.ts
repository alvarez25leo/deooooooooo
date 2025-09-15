import { AccessTokenCookieStore } from "./AccessTokenCookieStore";
import { PasswordResetTokenCookieStore } from "./PasswordResetTokenCookieStore";

export const TokenStores = {
  accessToken: AccessTokenCookieStore,
  passwordResetToken: PasswordResetTokenCookieStore,
};