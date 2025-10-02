"use client";

import { Avatar } from "@heroui/avatar";
import { useTranslations } from "next-intl";
import { useUserMenu } from "@/features/home/hooks/useUserMenu";
import ArrowDownIcon from "@/common/icons/arrows/ArrowDownIcon";
import ArrowUpIcon from "@/common/icons/arrows/ArrowUpIcon";

interface User {
  name?: string;
  email?: string;
}

interface UserMenuProps {
  user: User | null;
  locale: string;
  className?: string;
}

export default function UserMenu({ user, locale, className }: UserMenuProps) {
  const t = useTranslations("userMenu");
  const tCommon = useTranslations();
  const {
    showUserMenu,
    toggleUserMenu,
    handleProfileClick,
    handleDashboardClick,
    handleSettingsClick,
    handleLogout,
    getInitials,
    getDisplayName,
  } = useUserMenu(locale);

  return (
    <div className={`relative user-menu-container ${className || ""}`}>
      <div
        className="flex items-center gap-3 px-3 py-2 rounded-full cursor-pointer hover:bg-white/70 hover:shadow-sm transition-all duration-200 group"
        onClick={toggleUserMenu}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleUserMenu();
          }
        }}
        role="button"
        tabIndex={0}
      >
        <Avatar
          className="bg-gradient-to-r from-purple-500 to-primary text-white ring-2 ring-white shadow-md font-bold text-sm"
          name={getInitials(user?.name)}
          size="sm"
        />
        <div className="hidden md:flex flex-col items-start">
          <span className="text-sm font-medium text-gray-800 leading-tight">
            {getDisplayName(user?.name)}
          </span>
          <span className="text-xs text-gray-500 leading-tight">
            {t("myProfile")}
          </span>
        </div>
        {showUserMenu ? (
          <ArrowUpIcon className="h-5 w-5 text-gray-400 transition-transform duration-200" />
        ) : (
          <ArrowDownIcon className="h-5 w-5 text-gray-400 transition-transform duration-200" />
        )}
      </div>

      {showUserMenu && (
        <div className="absolute right-0 top-full mt-3 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-in slide-in-from-top-2 duration-200">
          {/* Header del menú */}
          <div className="px-4 py-3 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <Avatar
                className="bg-gradient-to-r from-purple-500 to-primary text-white font-bold"
                name={getInitials(user?.name)}
                size="sm"
              />
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {user?.name}
                </p>
                <p className="text-xs text-gray-500">
                  {user?.email || "usuario@example.com"}
                </p>
              </div>
            </div>
          </div>

          {/* Opciones del menú */}
          <div className="py-2">
            <button
              className="w-full px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-3"
              onClick={handleProfileClick}
            >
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
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              <span>{t("profile")}</span>
            </button>

            <button
              className="w-full px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-3"
              onClick={handleDashboardClick}
            >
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
                  d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 5a2 2 0 012-2h4a2 2 0 012 2v6H8V5z"
                />
              </svg>
              <span>{t("dashboard")}</span>
            </button>

            <button
              className="w-full px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-3"
              onClick={handleSettingsClick}
            >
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
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span>{t("settings")}</span>
            </button>
          </div>

          {/* Separador */}
          <div className="border-t border-gray-100 my-2"></div>

          {/* Logout */}
          <div className="py-2">
            <button
              className="w-full px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-3 group"
              onClick={handleLogout}
            >
              <svg
                className="w-4 h-4 text-red-400 group-hover:text-red-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013 3v1"
                />
              </svg>
              <span>{tCommon("logout")}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
