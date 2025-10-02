"use client";

import { Button } from "@heroui/button";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

import { DashboardHeader } from "@/features/dashboard/components";
import ProfileSettingsForm from "@/features/profile/components/ProfileSettingsForm";

export default function ProfilePage() {
  const router = useRouter();
  const t = useTranslations("profile");

  const handleBackToDashboard = () => {
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Dashboard Header */}
      <DashboardHeader />

      <div className="py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <div className="mb-6">
            <Button
              className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              startContent={
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M15 19l-7-7 7-7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                  />
                </svg>
              }
              variant="light"
              onClick={handleBackToDashboard}
            >
              {t("backToDashboard")}
            </Button>
          </div>

          {/* Page Title */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {t("title")}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {t("description")}
            </p>
          </div>

          {/* Profile Settings Form */}
          <ProfileSettingsForm />
        </div>
      </div>
    </div>
  );
}
