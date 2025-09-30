"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams, useParams } from "next/navigation";
import { useDisclosure } from "@heroui/modal";
import { AuthStep } from "@/features/auth/enums/authStep";
import { TokenStores } from "@/infrastructure/auth/TokenStores";
import { useUser } from "@/contexts/UserContext";

/** Maneja login por query (?login=1&next=...) y reset por query (?reset=1&token=...) */
export function useAuthGate() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [authStep, setAuthStep] = useState<AuthStep | null>(null);

  const router = useRouter();
  const sp = useSearchParams();
  const { locale } = useParams() as { locale: string };
  const { isAuthenticated } = useUser();

  function ensureLocalePath(path: string, loc: string) {
    if (!path) return `/${loc}/dashboard`;
    if (path.startsWith(`/${loc}/`) || path === `/${loc}`) return path;
    return path.startsWith("/") ? `/${loc}${path}` : `/${loc}/${path}`;
  }

  const showLogin = sp.get("login") === "1";
  const rawNext = sp.get("next") ?? `/${locale}/dashboard`;
  const target = useMemo(() => ensureLocalePath(rawNext, locale), [rawNext, locale]);

  function cleanParams(keys: string[]) {
    const params = new URLSearchParams(sp.toString());
    keys.forEach((k) => params.delete(k));
    const qs = params.toString();
    router.replace(qs ? `/${locale}?${qs}` : `/${locale}`, { scroll: false });
  }

  useEffect(() => {
    if (sp.get("reset") === "1" && sp.get("token")) return;
    if (showLogin && !isOpen) onOpen();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showLogin]);

  useEffect(() => {
    const isReset = sp.get("reset") === "1";
    const token = sp.get("token");
    if (!isReset || !token) return;

    TokenStores.passwordResetToken.set(token);
    setAuthStep(AuthStep.ResetPasswordForm);
    if (!isOpen) onOpen();
    cleanParams(["reset", "token", "login", "next"]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sp, locale, isOpen]);

  useEffect(() => {
    if (sp.get("reset") === "1" && sp.get("token")) return;
    if (isAuthenticated && showLogin) {
      cleanParams(["login", "next"]);
      router.push(target);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, showLogin, target]);

  /** Abre el modal de login y fija ?login=1&next=<ruta-actual> */
  function openLoginWithNext() {
    const current = `${window.location.pathname}${window.location.search}`;
    const params = new URLSearchParams(sp.toString());
    params.set("login", "1");
    params.set("next", current);
    router.replace(`/${locale}?${params.toString()}`, { scroll: false });
    onOpen();
  }

  /** Sincroniza cierre/apertura y limpia la query al cerrar */
  function handleOpenChange(open: boolean) {
    onOpenChange();
    if (!open) cleanParams(["login", "next"]);
  }

  return {
    isOpen,
    authStep,
    setAuthStep,
    handleOpenChange,
    openLoginWithNext,
  };
}
