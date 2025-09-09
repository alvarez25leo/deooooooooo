"use client";

import Link from "next/link";
import CTAButton from "@/features/home/components/CTAButton";
import VocariaLogo from "@/common/svgs/logo/VocariaLogo";
import * as React from "react";
import { useCtaStore } from "@/features/auth/stores/cta";
import SignInModal from "@/features/SignIn/components/modals/SignInModal";
import { useDisclosure } from "@heroui/modal";

interface Props {
    className?: string;
    ctaHref?: string;
}

export default function Header({className}: Props) {
    const { isOpen, onOpen, onOpenChange } = useDisclosure();
    const setStartedFromCta = useCtaStore((s) => s.setStartedFromCta);
    const startedFromCta = useCtaStore((s) => s.startedFromCta);
    const handleShowHome = () => {
        if (startedFromCta) setStartedFromCta(false);
    }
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
            <SignInModal 
              isOpen={isOpen}
              onOpenChange={onOpenChange}
            />
        </header>
    );
}
