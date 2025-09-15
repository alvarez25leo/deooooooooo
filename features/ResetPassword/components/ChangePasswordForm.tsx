"use client";
import * as React from "react";
import { TokenStores } from "@/infrastructure/auth/TokenStores";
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
import { ChangePasswordPayload } from "@/features/ResetPassword/interfaces/changePassword";

interface ChangePasswordFormProps {
  onChangeStep?: (step: AuthStep) => void;
  onOpenChange?: (open: boolean) => void;
}

export default function ChangePasswordForm({
    onChangeStep,
    onOpenChange,
}: ChangePasswordFormProps) {
    const router = useRouter();
    const params = useSearchParams();
    const { changePassword, loading, error, setError } = useChangePassword();
    const accessToken = TokenStores.accessToken.get();
    const resetToken = TokenStores.passwordResetToken.get();

    const formik = useFormik<ChangePasswordPayload>({
        initialValues: {
            new_password: "",
            confirm_password: "",
            reset_token: resetToken || undefined,
        },
        validationSchema: changePasswordSchema,
        validateOnBlur: false,
        validateOnChange: true,
        enableReinitialize: true,
        onSubmit: async (values, helpers) => {
            setError(null);
            try {
                const res = await changePassword(values);
                if (res && res.success) {
                    TokenStores.passwordResetToken.clear();
                    if (res && res.success && accessToken) {
                        handleRedirection("/dashboard");
                    } else {
                        handleRedirection("/", true);
                    }
                }
            } finally {
                helpers.setSubmitting(false);
            }
        },
    });

    const handleRedirection = (path:string, openSignIn?: Boolean) => {
        router.push(path);
        if (openSignIn){
            onChangeStep?.(AuthStep.SignIn);
            return;
        }
        onOpenChange?.(false);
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
