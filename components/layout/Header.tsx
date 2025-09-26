"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import CTAButton from "@/features/home/components/CTAButton";
import VocariaLogo from "@/common/svgs/logo/VocariaLogo";
import { useEffect, useState } from "react";
import { useCtaStore } from "@/features/auth/stores/cta";
import AuthModal from "@/features/auth/components/modals/AuthModal";
import { useDisclosure } from "@heroui/modal";
import { AuthStep } from "@/features/auth/enums/authStep";
import { TokenStores } from "@/infrastructure/auth/TokenStores";
import { useUser } from "@/contexts/UserContext";
import { Avatar } from "@heroui/avatar";

interface Props {
    className?: string;
    ctaHref?: string;
}

export default function Header({className}: Props) {
    const { isOpen, onOpen, onOpenChange } = useDisclosure();
    const setStartedFromCta = useCtaStore((s) => s.setStartedFromCta);
    const startedFromCta = useCtaStore((s) => s.startedFromCta);
    const router = useRouter();
    const [authStep, setAuthStep] = useState<AuthStep | null>(null);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const { user, isAuthenticated, logout } = useUser();

    // Debug logs
    console.log('Header - user:', user);
    console.log('Header - isAuthenticated:', isAuthenticated);

    const handleShowHome = () => {
        if (startedFromCta) setStartedFromCta(false);
    }

    const handleLogout = () => {
        logout();
        router.push("/");
    }

    const handleProfileClick = () => {
        router.push("/dashboard");
    }

    useEffect(() => {
        const rawHash = window.location.hash;
        const resetToken = rawHash.replace("#reset-password?token=", "");
        const hasResetHash = rawHash.startsWith("#reset-password");
        const pathname = window.location.pathname;
        if (resetToken && hasResetHash) {
            TokenStores.passwordResetToken.set(resetToken);
            setAuthStep(AuthStep.ResetPasswordForm);
            onOpen();
        } else if (pathname === "/") {
            router.push("/");
        }
    }, []);

    // Cerrar menú de usuario al hacer clic fuera
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Element;
            if (showUserMenu && !target.closest('.user-menu-container')) {
                setShowUserMenu(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [showUserMenu]);

    return (
        <header
            className={["w-full bg-transparent h-15 md:h-20", className || ""].join(" ")}
        >
            <div className="mx-auto max-w-6xl px-4 py-4 md:py-6 flex items-center justify-between h-full">
            <Link href="/" className="h-full w-auto" onClick={handleShowHome}>
                <VocariaLogo/>
            </Link>
            
            {isAuthenticated ? (
                <div className="relative user-menu-container">
                    <div 
                        className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={() => setShowUserMenu(!showUserMenu)}
                    >
                        <Avatar 
                            size="sm" 
                            name={user?.name || "Usuario"} 
                            className="bg-primary text-white"
                        />
                        <span className="hidden md:block text-sm font-medium text-gray-700">
                            {user?.name || "Mi perfil"}
                        </span>
                    </div>
                    
                    {showUserMenu && (
                        <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                            <button
                                className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                                onClick={() => {
                                    handleProfileClick();
                                    setShowUserMenu(false);
                                }}
                            >
                                Entrar a mi perfil
                            </button>
                            <button
                                className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 transition-colors"
                                onClick={() => {
                                    handleLogout();
                                    setShowUserMenu(false);
                                }}
                            >
                                Cerrar sesión
                            </button>
                        </div>
                    )}
                </div>
            ) : (
                <CTAButton onPress={onOpen} text="Iniciar sesión" className="hidden md:flex" />
            )}
            </div>
            <AuthModal 
                isOpen={isOpen}
                onOpenChange={onOpenChange}
                authStep = { authStep ?? undefined}
            />
        </header>
    );
}
