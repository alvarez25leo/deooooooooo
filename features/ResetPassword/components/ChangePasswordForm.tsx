"use client";
import * as React from "react";
import { Button } from "@heroui/button";
import { useFormik } from "formik";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";

import { TokenStores } from "@/infrastructure/auth/TokenStores";
import TitleSection from "@/features/SignIn/components/TitleSection";
import { AuthStep } from "@/features/auth/enums/authStep";
import PswInputForm from "@/components/inputs/PswInputForm";
import ErrorMessage from "@/components/errors/ErrorMessage";
import ChangePasswordError from "@/features/ResetPassword/components/ChangePasswordError";
import { changePasswordSchema } from "@/features/ResetPassword/schemas/changePasswordSchema";
import { useChangePassword } from "@/features/ResetPassword/hooks/useChangePassword";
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
  const { changePassword, loading, error, setError } = useChangePassword();
  const accessToken = TokenStores.accessToken.get();
  const resetToken = TokenStores.passwordResetToken.get();
  const t = useTranslations();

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

  const handleRedirection = (path: string, openSignIn?: Boolean) => {
    onOpenChange?.(false);
    router.push(path);
    if (openSignIn) {
      setTimeout(() => {
        onChangeStep?.(AuthStep.SignIn);
        onOpenChange?.(true);
      }, 100);
    }
  };

  return (
    <section className="flex flex-col gap-6 w-full">
      <TitleSection
        description={t("settings.password.setPasswordDescription")}
        title={t("settings.password.setPasswordTitle")}
      />
      <ChangePasswordError formik={formik} message={error || undefined} />
      <form className="flex flex-col gap-4" onSubmit={formik.handleSubmit}>
        {/* NEW PASSWORD */}
        <div>
          <PswInputForm
            isError={Boolean(
              formik.touched.new_password && formik.errors.new_password,
            )}
            name="new_password"
            placeholder={t("settings.password.newPasswordPlaceholderReset")}
            value={formik.values.new_password}
            onBlur={formik.handleBlur}
            onChange={formik.handleChange}
          />
          {formik.touched.new_password &&
            formik.errors.new_password &&
            formik.errors.new_password !== "required" && (
              <ErrorMessage
                className="text-sm"
                message={formik.errors.new_password}
              />
            )}
        </div>

        {/* CONFIRM PASSWORD */}
        <div>
          <PswInputForm
            isError={Boolean(
              formik.touched.confirm_password && formik.errors.confirm_password,
            )}
            name="confirm_password"
            placeholder={t("settings.password.repeatPasswordPlaceholder")}
            value={formik.values.confirm_password}
            onBlur={formik.handleBlur}
            onChange={formik.handleChange}
          />
          {formik.touched.confirm_password &&
            formik.errors.confirm_password &&
            formik.errors.confirm_password !== "required" && (
              <ErrorMessage
                className="text-sm"
                message={formik.errors.confirm_password}
              />
            )}
        </div>

        <div className="w-full">
          <Button
            className="w-full font-semibold bg-dark text-white mt-4"
            color="primary"
            isDisabled={formik.isSubmitting || loading}
            isLoading={formik.isSubmitting || loading}
            radius="full"
            type="submit"
          >
            {loading
              ? t("settings.password.changing")
              : t("settings.password.changeButton")}
          </Button>
        </div>
      </form>

      <div className="text-[#0C0E3E]">
        <p>
          {t("settings.password.noAccount")}{" "}
          <a
            className="text-primary"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onChangeStep?.(AuthStep.SignUp);
            }}
          >
            {t("settings.password.signUp")}
          </a>
        </p>
      </div>
    </section>
  );
}
