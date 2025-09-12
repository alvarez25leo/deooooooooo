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

interface Props {
    className?: string;
    ctaHref?: string;
}

export default function Header({className}: Props) {
    const { isOpen, onOpen, onOpenChange } = useDisclosure();
    const setStartedFromCta = useCtaStore((s) => s.setStartedFromCta);
    const startedFromCta = useCtaStore((s) => s.startedFromCta);
    const pathname = usePathname();
    const router = useRouter();
    const [authStep, setAuthStep] = useState<AuthStep | null>(null);
    const [tokenReset, setTokenReset] = useState<string | null>(null);

    const handleShowHome = () => {
        if (startedFromCta) setStartedFromCta(false);
    }

    useEffect(() => {
        const rawHash = window.location.hash;
        const token = rawHash.replace("#reset-password?token=", "");
        const hasResetHash = rawHash.startsWith("#reset-password");
        if (token && hasResetHash) {
            setAuthStep(AuthStep.ResetPasswordForm);
            onOpen();
        } else{
            router.push("/");
        }
    }, []);

    return (
        <header
            className={["w-full bg-transparent h-15 md:h-20", className || ""].join(" ")}
        >
            <div className="mx-auto max-w-6xl px-4 py-4 md:py-6 flex items-center justify-between h-full">
            <Link href="/" className="h-full w-auto" onClick={handleShowHome}>
                <VocariaLogo/>
            </Link>
            <CTAButton onPress={onOpen} text="Iniciar sesión" className="hidden md:flex" />
            </div>
            <AuthModal 
                isOpen={isOpen}
                onOpenChange={onOpenChange}
                authStep = { authStep ?? undefined}
                tokenReset={tokenReset ?? undefined}
            />
        </header>
    );
}
