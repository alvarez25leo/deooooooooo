import React from "react";

import ErrorMessage from "@/components/errors/ErrorMessage";

interface ForgotPasswordErrorProps {
  formik: any;
  message?: string;
}

export default function ForgotPasswordError({
  formik,
  message,
}: ForgotPasswordErrorProps) {
  function getErrorMessage() {
    if (!!formik.errors.email && formik.touched.email) {
      return "¡Casi lo logras! tienes que agregar tu correo electrónico ✍️.";
    }
    if (message === "email_not_found") {
      return "Parece que este correo no está registrado 😊. Regístrate para obtener una cuenta.";
    }
    if (message === "api_error") {
      return "Algo no salió como esperábamos 😅. No se pudo enviar el correo de recuperación. Inténtalo nuevamente.";
    }
    if (message) {
      return `⚠️ ${message}`;
    }

    return undefined;
  }

  const classNameError =
    "text-white text-center px-4 py-4 rounded-2xl bg-brand/70 w-auto";

  return getErrorMessage() ? (
    <ErrorMessage className={classNameError} message={getErrorMessage()} />
  ) : null;
}
