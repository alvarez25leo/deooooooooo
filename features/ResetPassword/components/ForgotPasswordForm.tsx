"use client";
import * as React from "react";
import { useFormik } from "formik";
import { Button } from "@heroui/button";

import TitleSection from "@/features/SignIn/components/TitleSection";
import CustomInputForm from "@/components/inputs/CustomInputForm";
import { AuthStep } from "@/features/auth/enums/authStep";
import { forgotPasswordSchema } from "@/features/ResetPassword/schemas/forgotPasswordSchema";
import { useForgotPassword } from "@/features/ResetPassword/hooks/useForgotPassword";
import ForgotPasswordError from "@/features/ResetPassword/components/ForgotPasswordFormError";

interface ForgotPasswordFormProps {
  onChangeStep?: (step: AuthStep) => void;
}

type FormValues = {
  email: string;
};

export default function ForgotPasswordForm({
  onChangeStep,
}: ForgotPasswordFormProps) {
  const { forgotPassword, loading, error, success, setError } =
    useForgotPassword();

  const formik = useFormik<FormValues>({
    initialValues: { email: "" },
    validationSchema: forgotPasswordSchema,
    validateOnBlur: true,
    validateOnChange: false,
    enableReinitialize: false,
    onSubmit: async (values, helpers) => {
      setError(null);
      try {
        await forgotPassword(values); // POST /auth/forgot-password
        // Opcional: volver a SignIn tras éxito
        // onChangeStep?.(AuthStep.SignIn);
      } finally {
        helpers.setSubmitting(false);
      }
    },
  });

  return (
    <section className="flex flex-col gap-6 w-full">
      <TitleSection
        description="Ingresa tu correo electrónico para restablecer tu acceso de forma segura."
        title="Recuperar contraseña"
      />

      <ForgotPasswordError formik={formik} message={error || undefined} />
      {success && (
        <div className="border border-green-300 rounded-xl bg-green-50 p-4 text-center">
          <p className="text-green-600 text-sm" role="status">
            {success}
          </p>
        </div>
      )}

      <form className="flex flex-col gap-4" onSubmit={formik.handleSubmit}>
        <CustomInputForm
          isError={Boolean(formik.touched.email && formik.errors.email)}
          name="email"
          placeholder="Ingresa tu email"
          type="text"
          value={formik.values.email}
          onBlur={formik.handleBlur}
          onChange={formik.handleChange}
        />

        <div className="w-full">
          <Button
            className="w-full font-semibold bg-dark text-white mt-4"
            color="primary"
            isDisabled={formik.isSubmitting || loading}
            isLoading={formik.isSubmitting || loading}
            radius="full"
            type="submit"
          >
            Recuperar
          </Button>
        </div>
      </form>

      <div className="text-[#0C0E3E]">
        <p>
          ¿No tienes una cuenta?{" "}
          <a
            className="text-primary"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onChangeStep?.(AuthStep.SignUp);
            }}
          >
            Regístrate
          </a>
        </p>
      </div>
    </section>
  );
}
