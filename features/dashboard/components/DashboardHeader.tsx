"use client";

import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";

import VocariaLogoShort from "@/common/svgs/logo/VocariaLogoShort";
import UserMenu from "@/components/layout/UserMenu";
import { useUser } from "@/contexts/UserContext";

interface DashboardHeaderProps {
  className?: string;
}

export function DashboardHeader({ className }: DashboardHeaderProps) {
  const router = useRouter();
  const { locale } = useParams() as { locale: string };
  const { user } = useUser();

  const handleShowHome = () => {
    router.push(`/${locale}`);
  };

  return (
    <header
      className={`bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 ${className || ""}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="h-8 w-auto cursor-pointer" onClick={handleShowHome}>
              <VocariaLogoShort />
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center">
            <UserMenu user={user} locale={locale} />
          </div>
        </div>
      </div>
    </header>
  );
}
