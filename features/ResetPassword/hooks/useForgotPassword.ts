import type {
  ForgotPasswordPayload,
  ForgotPasswordResponse,
} from "@/features/ResetPassword/interfaces/forgotPassword";

import * as React from "react";

import { forgotPasswordService } from "@/features/auth/services/auth.service";

export function useForgotPassword() {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<string | null>(null);

  const forgotPassword = async (
    payload: ForgotPasswordPayload,
  ): Promise<ForgotPasswordResponse> => {
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const res = await forgotPasswordService(payload);

      if (!res?.success) {
        throw new Error(
          res?.message || "No se pudo enviar el correo de recuperación.",
        );
      }
      setSuccess(
        "🥳🎈 ¡Listo! Te enviamos un correo con instrucciones para recuperar tu contraseña. Revisa tu bandeja de entrada. 🎉😊",
      );

      return res;
    } catch (e: any) {
      const msg =
        e?.response?.data?.message ??
        e?.message ??
        "No se pudo enviar el correo de recuperación. Inténtalo nuevamente.";

      setError(msg);
      throw e;
    } finally {
      setLoading(false);
    }
  };

  return { forgotPassword, loading, error, success, setError, setSuccess };
}
