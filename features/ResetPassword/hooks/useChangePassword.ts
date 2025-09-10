import * as React from "react";
import { changePasswordService } from "@/features/auth/services/auth.service";
import type { ChangePasswordPayload, ChangePasswordResponse } from "@/features/ResetPassword/interfaces/changePassword";

export function useChangePassword() {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

    const changePassword = async (payload: ChangePasswordPayload): Promise<ChangePasswordResponse> => {
        setLoading(true);
        setError(null);
        try {
            const res = await changePasswordService(payload);
            console.log("Respuesta del cambio de contraseña:", res);
            if (!res?.success) {
                throw new Error(res?.message || "No se pudo cambiar la contraseña.");
            }
            return res;
        } catch (e: any) {
            const msg = e?.response?.data?.detail.error ?? "api_error";
            setError(msg);
            throw e;
        } finally {
            setLoading(false);
        }
    };

  return { changePassword, loading, error, setError };
}
