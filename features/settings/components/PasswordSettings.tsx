"use client";

import { useState } from "react";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { useFormik } from "formik";
import { useTranslations } from "next-intl";

import { useNotification } from "@/components/notifications/NotificationProvider";
import { useChangePasswordWithCurrent } from "@/features/settings/hooks/useChangePasswordWithCurrent";
import { changePasswordWithCurrentSchema } from "@/features/settings/schemas/changePasswordWithCurrentSchema";
import { ChangePasswordWithCurrentPayload } from "@/features/settings/interfaces/changePasswordWithCurrent";

export default function PasswordSettings() {
  const { showNotification } = useNotification();
  const { changePasswordWithCurrent, loading, error, success, setError } =
    useChangePasswordWithCurrent();
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const t = useTranslations();

  const formik = useFormik<
    ChangePasswordWithCurrentPayload & { confirm_password: string }
  >({
    initialValues: {
      current_password: "",
      new_password: "",
      confirm_password: "",
    },
    validationSchema: changePasswordWithCurrentSchema,
    validateOnBlur: false,
    validateOnChange: true,
    enableReinitialize: true,
    onSubmit: async (values, helpers) => {
      setError(null);
      try {
        const { confirm_password, ...payload } = values;
        const res = await changePasswordWithCurrent(payload);

        if (res && res.success) {
          // Show success notification
          showNotification({
            type: "success",
            title: t("settings.password.successTitle"),
            message: res.message || t("settings.password.successMessage"),
            duration: 4000,
          });

          // Reset form
          formik.resetForm();
        }
      } catch (error) {
        // Error is handled by the hook and will be shown in the error state
      } finally {
        helpers.setSubmitting(false);
      }
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} className="space-y-6">
      {/* Error Message */}
      {error && (
        <div className="border border-red-300 rounded-xl bg-red-50 p-4">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <svg
                className="w-5 h-5 text-red-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-red-600 text-sm font-medium" role="status">
                {error}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setError(null)}
              className="flex-shrink-0 p-1 rounded-full hover:bg-red-100 transition-colors"
            >
              <svg
                className="w-4 h-4 text-red-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {t("settings.password.currentPassword")}
          </label>
          <Input
            type={showCurrentPassword ? "text" : "password"}
            value={formik.values.current_password}
            onChange={(e) => {
              // Limpiar error cuando el usuario empiece a escribir
              if (error) setError(null);
              formik.handleChange(e);
            }}
            onBlur={formik.handleBlur}
            name="current_password"
            placeholder={t("settings.password.currentPasswordPlaceholder")}
            required
            isInvalid={Boolean(
              formik.touched.current_password && formik.errors.current_password,
            )}
            errorMessage={
              formik.touched.current_password &&
              formik.errors.current_password &&
              formik.errors.current_password !== "required" &&
              formik.errors.current_password
            }
            endContent={
              <button
                type="button"
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                className="focus:outline-none"
              >
                {showCurrentPassword ? (
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                )}
              </button>
            }
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {t("settings.password.newPassword")}
          </label>
          <Input
            type={showNewPassword ? "text" : "password"}
            value={formik.values.new_password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            name="new_password"
            placeholder={t("settings.password.newPasswordPlaceholder")}
            required
            isInvalid={Boolean(
              formik.touched.new_password && formik.errors.new_password,
            )}
            errorMessage={
              formik.touched.new_password &&
              formik.errors.new_password &&
              formik.errors.new_password !== "required" &&
              formik.errors.new_password
            }
            endContent={
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="focus:outline-none"
              >
                {showNewPassword ? (
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                )}
              </button>
            }
          />
          <p className="text-xs text-gray-500 mt-1">
            {t("settings.password.passwordRequirements")}
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {t("settings.password.confirmPassword")}
          </label>
          <Input
            type={showConfirmPassword ? "text" : "password"}
            value={formik.values.confirm_password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            name="confirm_password"
            placeholder={t("settings.password.confirmPasswordPlaceholder")}
            required
            isInvalid={Boolean(
              formik.touched.confirm_password && formik.errors.confirm_password,
            )}
            errorMessage={
              formik.touched.confirm_password &&
              formik.errors.confirm_password &&
              formik.errors.confirm_password !== "required" &&
              formik.errors.confirm_password
            }
            endContent={
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="focus:outline-none"
              >
                {showConfirmPassword ? (
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                )}
              </button>
            }
          />
        </div>
      </div>

      <div className="flex justify-end">
        <Button
          type="submit"
          color="primary"
          isLoading={loading}
          disabled={
            loading ||
            !formik.values.current_password ||
            !formik.values.new_password ||
            !formik.values.confirm_password ||
            Boolean(formik.errors.current_password) ||
            Boolean(formik.errors.new_password) ||
            Boolean(formik.errors.confirm_password)
          }
        >
          {loading
            ? t("settings.password.updating")
            : t("settings.password.updateButton")}
        </Button>
      </div>
    </form>
  );
}
