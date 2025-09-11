"use client";
import * as React from "react";
import TitleSection from "@/features/SignIn/components/TitleSection";
import CustomInputForm from "@/components/inputs/CustomInputForm";
import { useFormik } from "formik";
import { Button } from "@heroui/button";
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

export default function ForgotPasswordForm({ onChangeStep }: ForgotPasswordFormProps) {
    const { forgotPassword, loading, error, success, setError } = useForgotPassword();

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
            title="Recuperar contraseña"
            description="Ingresa tu correo electrónico para restablecer tu acceso de forma segura."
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
                type="text"
                name="email"
                placeholder="Ingresa tu email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                isError={Boolean(formik.touched.email && formik.errors.email)}
            />

            <div className="w-full">
                <Button
                    color="primary"
                    radius="full"
                    className="w-full font-semibold bg-dark text-white mt-4"
                    type="submit"
                    isDisabled={formik.isSubmitting || loading}
                    isLoading={formik.isSubmitting || loading}
                >
                    Recuperar
                </Button>
            </div>
        </form>

        <div className="text-[#0C0E3E]">
            <p>
                ¿No tienes una cuenta?{" "}
            <a
                href="#"
                onClick={(e) => {
                e.preventDefault();
                onChangeStep?.(AuthStep.SignUp);
                }}
                className="text-primary"
            >
                Regístrate
            </a>
            </p>
        </div>
        </section>
    );
}