"use client";
import * as React from "react";
import TitleSection from "@/features/SignIn/components/TitleSection";
import { Button } from "@heroui/button";
import { AuthStep } from "@/features/auth/enums/authStep";
import PswInputForm from "@/components/inputs/PswInputForm";
import ErrorMessage from "@/components/errors/ErrorMessage";
import ChangePasswordError from "@/features/ResetPassword/components/ChangePasswordError";
import { useFormik } from "formik";
import { changePasswordSchema } from "@/features/ResetPassword/schemas/changePasswordSchema";
import { useChangePassword } from "@/features/ResetPassword/hooks/useChangePassword";
import { useRouter, useSearchParams } from "next/navigation";

interface ChangePasswordFormProps {
  onChangeStep?: (step: AuthStep) => void;
  resetToken?: string;
  onOpenChange?: (open: boolean) => void;
}

type FormValues = {
  new_password: string;
  confirm_password: string;
  access_token: string;
};

export default function ChangePasswordForm({
    onChangeStep,
    resetToken,
    onOpenChange,
}: ChangePasswordFormProps) {
    const router = useRouter();
    const params = useSearchParams();
    const { changePassword, loading, error, setError } = useChangePassword();

    // token desde props o query (?token=)
    //   const tokenFromQuery = params.get("token") || params.get("t") || "";
    //   const token = resetToken ?? tokenFromQuery;

    const formik = useFormik<FormValues>({
    initialValues: {
        new_password: "",
        confirm_password: "",
        access_token: "",
    },
        validationSchema: changePasswordSchema,
        validateOnBlur: false,
        validateOnChange: true,
        enableReinitialize: true,
    onSubmit: async (values, helpers) => {
        setError(null);
        try {
            const access_token = typeof window !== "undefined" ? localStorage.getItem("access_token") || "" : "";
            const res = await changePassword({ ...values, access_token });
            if (res && res.success) {
                handleLoginSuccess();
            }
        } finally {
            helpers.setSubmitting(false);
        }
        },
    });

    const handleLoginSuccess = () => {
        onOpenChange?.(false);
        router.push("/dashboard");
    };

    return (
        <section className="flex flex-col gap-6 w-full">
        <TitleSection
            title="Establece tu contraseña"
            description="Establece una nueva contraseña para tu cuenta"
        />
        <ChangePasswordError formik={formik} message={error || undefined} />
        <form className="flex flex-col gap-4" onSubmit={formik.handleSubmit}>
            {/* NEW PASSWORD */}
            <div>
                <PswInputForm
                    name="new_password"
                    placeholder="Ingresa nueva contraseña"
                    value={formik.values.new_password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    isError={Boolean(formik.touched.new_password && formik.errors.new_password)}
                />
                {formik.touched.new_password && formik.errors.new_password && (formik.errors.new_password !== "required") && (
                    <ErrorMessage className="text-sm" message={formik.errors.new_password} />
                )}
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
                <PswInputForm
                    name="confirm_password"
                    placeholder="Repetir contraseña"
                    value={formik.values.confirm_password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    isError={Boolean(
                        formik.touched.confirm_password && formik.errors.confirm_password
                    )}
                />
                {formik.touched.confirm_password && formik.errors.confirm_password && (formik.errors.confirm_password !== "required") && (
                    <ErrorMessage className="text-sm" message={formik.errors.confirm_password} />
                )}
            </div>

            <div className="w-full">
            <Button
                color="primary"
                radius="full"
                className="w-full font-semibold bg-dark text-white mt-4"
                type="submit"
                isDisabled={formik.isSubmitting || loading}
                isLoading={formik.isSubmitting || loading}
            >
                Cambiar contraseña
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
