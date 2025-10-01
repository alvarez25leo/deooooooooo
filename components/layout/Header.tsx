"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Avatar } from "@heroui/avatar";

import CTAButton from "@/features/home/components/CTAButton";
import VocariaLogo from "@/common/svgs/logo/VocariaLogo";
import { useCtaStore } from "@/features/auth/stores/cta";
import AuthModal from "@/features/auth/components/modals/AuthModal";
import { useUser } from "@/contexts/UserContext";
import { useAuthGate } from "@/features/auth/hooks/useAuthGate";
import { useUserMenu } from "@/features/home/hooks/useUserMenu";

interface Props {
  className?: string;
  ctaHref?: string;
}

export default function Header({ className }: Props) {
  const { locale } = useParams() as { locale: string };
  const { user, isAuthenticated } = useUser();
  const setStartedFromCta = useCtaStore((s) => s.setStartedFromCta);
  const startedFromCta = useCtaStore((s) => s.startedFromCta);

  const {
    isOpen,
    authStep,
    setAuthStep,
    handleOpenChange,
    openLoginWithNext,
  } = useAuthGate();

  const { showUserMenu, toggleUserMenu, handleProfileClick, handleLogout } =
    useUserMenu(locale);

  function handleShowHome() {
    if (startedFromCta) setStartedFromCta(false);
  }

  return (
    <header
      className={["w-full bg-transparent h-15 md:h-20", className || ""].join(
        " ",
      )}
    >
      <div className="mx-auto max-w-6xl px-4 py-4 md:py-6 flex items-center justify-between h-full">
        <Link
          className="h-full w-auto"
          href={`/${locale}`}
          onClick={handleShowHome}
        >
          <VocariaLogo />
        </Link>

        {isAuthenticated ? (
          <div className="relative user-menu-container">
            <div
              className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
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
                className="bg-primary text-white"
                name={user?.name || "Usuario"}
                size="sm"
              />
              <span className="hidden md:block text-sm font-medium text-gray-700">
                {user?.name || "Mi perfil"}
              </span>
            </div>

            {showUserMenu && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                <button
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                  onClick={handleProfileClick}
                >
                  Entrar a mi perfil
                </button>
                <button
                  className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 transition-colors"
                  onClick={handleLogout}
                >
                  Cerrar sesión
                </button>
              </div>
            )}
          </div>
        ) : (
          <CTAButton
            className="hidden md:flex"
            text="Iniciar sesión"
            onPress={() => {
              setAuthStep(null);
              openLoginWithNext();
            }}
          />
        )}
      </div>

      <AuthModal
        authStep={authStep ?? undefined}
        isOpen={isOpen}
        onOpenChange={handleOpenChange}
      />
    </header>
  );
}
