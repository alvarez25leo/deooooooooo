import React from "react";

import ErrorMessage from "@/components/errors/ErrorMessage";

interface StepRegisterErrorProps {
  formik: any;
  errorPhone?: boolean;
  errorEmail?: boolean;
  errorApi?: boolean;
  origin?: string;
  className?: string;
  message?: string;
}

export default function StepRegisterError({
  formik,
  errorPhone,
  errorEmail,
  errorApi,
  origin,
  className = "",
  message,
}: StepRegisterErrorProps) {
  function getErrorMessage() {
    if (!!formik.errors.interests && formik.touched.interests) {
      return "¡Casi lo logras! Solo falta seleccionar que te gustaría aprender ✍️.";
    }
    if (!!formik.errors.communication && formik.touched.communication) {
      return "¡Casi lo logras! Solo falta seleccionar como prefieres que te hable tu bot ✍️.";
    }
    if (!!formik.errors.frequency && formik.touched.frequency) {
      return "¡Casi lo logras! Solo falta seleccionar una frecuencia para recibir tus aprendizajes ✍️.";
    }
    if (
      (!!formik.errors.email && formik.touched.email) ||
      (!!formik.errors.phone && formik.touched.phone) ||
      (!!formik.errors.fullName && formik.touched.fullName)
    ) {
      return "¡Casi lo logras! Solo falta completar todos los campos obligatorios ✍️.";
    }
    if (errorEmail && errorPhone) {
      return "Parece que este correo y número ya están registrados 😊. Prueba con otros datos o inicia sesión con tu cuenta.";
    }
    if (errorEmail) {
      return "Parece que este correo ya está registrado 😊. Prueba con otro o inicia sesión con tu cuenta.";
    }
    if (errorPhone) {
      return "Ups… este número ya está asociado a otra cuenta 📱. Intenta con uno diferente.";
    }
    if (message) {
      return `⚠️ ${message}`;
    }
    if (errorApi) {
      return "Algo no salió como esperábamos 😅. Intenta de nuevo en un momento.";
    }

    return undefined;
  }

  const classNameError =
    origin === "footer"
      ? "text-white text-center px-2 py-4 rounded-2xl bg-brand/10 mb-8"
      : "text-brand text-center px-4 py-4 rounded-2xl bg-[#FF778533] w-auto";

  return getErrorMessage() ? (
    <ErrorMessage
      className={classNameError + " " + className}
      message={getErrorMessage()}
    />
  ) : null;
}
