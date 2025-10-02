import type {
  ChangePasswordWithCurrentPayload,
  ChangePasswordWithCurrentResponse,
} from "@/features/settings/interfaces/changePasswordWithCurrent";

import * as React from "react";

import { changePasswordWithCurrentService } from "@/features/auth/services/auth.service";

export function useChangePasswordWithCurrent() {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<string | null>(null);

  const changePasswordWithCurrent = async (
    payload: ChangePasswordWithCurrentPayload,
  ): Promise<ChangePasswordWithCurrentResponse> => {
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await changePasswordWithCurrentService(payload);

      console.log("Respuesta del cambio de contraseña:", res);
      if (!res?.success) {
        throw new Error(res?.message || "Error al cambiar la contraseña");
      }

      setSuccess(res.message || "Contraseña actualizada correctamente");
      return res;
    } catch (e: any) {
      // Manejo específico de errores del servidor
      let msg = "Error al cambiar la contraseña";

      if (e?.response?.data?.detail?.message) {
        // Error específico del servidor (ej: "La contraseña actual es incorrecta")
        msg = e.response.data.detail.message;
      } else if (e?.response?.data?.message) {
        // Mensaje general del servidor
        msg = e.response.data.message;
      } else if (e?.message) {
        // Mensaje de error local
        msg = e.message;
      }

      setError(msg);
      throw e;
    } finally {
      setLoading(false);
    }
  };

  return {
    changePasswordWithCurrent,
    loading,
    error,
    success,
    setError,
    setSuccess,
  };
}
