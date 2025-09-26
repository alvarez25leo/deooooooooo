import React from "react";

import ErrorMessage from "@/components/errors/ErrorMessage";

interface ChangePasswordErrorProps {
  formik: any;
  message?: string;
}

export default function ChangePasswordError({
  formik,
  message,
}: ChangePasswordErrorProps) {
  function getErrorMessage() {
    if (
      (formik.errors.new_password === "required" &&
        formik.touched.new_password === "required") ||
      (formik.errors.confirm_password === "required" &&
        formik.touched.confirm_password)
    ) {
      return "¡Casi lo logras! Solo falta completar todos los campos obligatorios ✍️.";
    }
    // if (message === "psw_error") {
    //   return "🔐 Ups… la contraseña no coincide. Verifícala e inténtalo otra vez.";
    // }
    // if (message === "email_error") {
    //   return "Parece que este correo no está registrado 😊. Regístrate para obtener una cuenta.";
    // }

    if (message === "api_error") {
      return "Algo no salió como esperábamos 😅. Intenta de nuevo en un momento.";
    }

    return undefined;
  }

  const classNameError =
    "text-white text-center px-4 py-4 rounded-2xl bg-brand/70 w-auto";

  return getErrorMessage() ? (
    <ErrorMessage className={classNameError} message={getErrorMessage()} />
  ) : null;
}
