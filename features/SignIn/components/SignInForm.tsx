"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import { Button } from "@heroui/button";

import TitleSection from "@/features/SignIn/components/TitleSection";
import CustomInputForm from "@/components/inputs/CustomInputForm";
import PswInputForm from "@/components/inputs/PswInputForm";
import { AuthStep } from "@/features/auth/enums/authStep";
import { signInSchema } from "@/features/SignIn/schemas/signInSchema";
import { useSignIn } from "@/features/SignIn/hooks/useSignIn";
import LoginError from "@/features/SignIn/components/loginError";
import { SignInFormValues } from "@/features/SignIn/interfaces/signIn";
import { useUser } from "@/contexts/UserContext";

interface SignInFormProps {
  onRegister?: () => void;
  onForgotPassword?: () => void;
  onSignIn?: () => void;
  onChangeStep?: (step: AuthStep) => void;
  onOpenChange?: (open: boolean) => void;
}

export default function SignInForm({
  onRegister,
  onForgotPassword,
  onSignIn,
  onChangeStep,
  onOpenChange,
}: SignInFormProps) {
  const router = useRouter();
  const { login, loading, error, setError } = useSignIn();
  const { login: loginUser } = useUser();

  const formInitialValues: SignInFormValues = { identifier: "", password: "" };

  const formik = useFormik<SignInFormValues>({
    initialValues: formInitialValues,
    validationSchema: signInSchema,
    onSubmit: async (values, helpers) => {
      setError(null);
      try {
        const res = await login(values);

        if (!res?.requires_password_change) {
          console.log("res", res);
          handleLoginSuccess();
        } else {
          onChangeStep?.(AuthStep.ResetPasswordForm);
        }
      } finally {
        helpers.setSubmitting(false);
      }
    },
    validateOnBlur: false, // valida al change y al submit
    validateOnChange: false, // valida al blur y al submit (más UX-friendly)
    enableReinitialize: false,
  });

  const handleLoginSuccess = () => {
    // Actualizar el contexto de usuario con los datos del localStorage
    const userData = localStorage.getItem("user_data");

    if (userData) {
      loginUser(JSON.parse(userData));
    }
    onOpenChange?.(false);
    router.push("/dashboard");
  };

  return (
    <section className="flex flex-col gap-6 w-full">
      <TitleSection
        description="Recibe beneficios por las millas recorridas."
        title="Iniciar sesión"
      />
      <LoginError formik={formik} message={error || undefined} />
      <form className="flex flex-col gap-4" onSubmit={formik.handleSubmit}>
        {/* IDENTIFIER */}
        <CustomInputForm
          errorMessage={
            formik.touched.identifier ? formik.errors.identifier : undefined
          }
          isError={Boolean(
            formik.touched.identifier && formik.errors.identifier,
          )}
          name="identifier"
          placeholder="Correo electrónico"
          type="text"
          value={formik.values.identifier}
          onBlur={formik.handleBlur}
          onChange={formik.handleChange}
        />
        {/* PASSWORD */}
        <PswInputForm
          errorMessage={
            formik.touched.password ? formik.errors.password : undefined
          }
          isError={Boolean(formik.touched.password && formik.errors.password)}
          name="password"
          placeholder="Contraseña"
          value={formik.values.password}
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
            Ingresar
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
              onRegister?.();
            }}
          >
            Regístrate
          </a>
        </p>
        <p>
          ¿Has olvidado tu contraseña?{" "}
          <a
            className="text-primary"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onChangeStep?.(AuthStep.ForgotPassword);
              onForgotPassword?.();
            }}
          >
            Recuperar tu contraseña
          </a>
        </p>
      </div>
    </section>
  );
}
