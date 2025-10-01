"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Avatar } from "@heroui/avatar";

import CTAButton from "@/features/home/components/CTAButton";
import VocariaLogo from "@/common/svgs/logo/VocariaLogo";
import { useCtaStore } from "@/features/auth/stores/cta";
import AuthModal from "@/features/auth/components/modals/AuthModal";
import UserMenu from "@/components/layout/UserMenu";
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
    openLogin,
  } = useAuthGate();

  const {
    showUserMenu,
    toggleUserMenu,
    handleProfileClick,
    handleLogout,
    getInitials,
  } = useUserMenu(locale);

  function handleShowHome() {
    if (startedFromCta) setStartedFromCta(false);
  }

  return (
    <header className={["w-full bg-transparent h-15 md:h-20", className || ""].join(" ")}>
      <div className="mx-auto max-w-6xl px-4 py-4 md:py-6 flex items-center justify-between h-full">
        <Link className="h-full w-auto" href={`/${locale}`} onClick={handleShowHome}>
          <VocariaLogo className="h-5 md:h-8" />
        </Link>

        {isAuthenticated ? (
          <UserMenu user={user} locale={locale} />
        ) : (
          <CTAButton
            text="Iniciar sesión"
            onPress={() => {
              setAuthStep(null);
              openLogin();
            }}
          />
        )}
      </div>

      <AuthModal authStep={authStep ?? undefined} isOpen={isOpen} onOpenChange={handleOpenChange} />
    </header>
  );
}
