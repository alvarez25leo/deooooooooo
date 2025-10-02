"use client";

import { useRouter, usePathname } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { useCallback } from "react";

export function useLanguage() {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();

  const changeLanguage = useCallback(
    (newLocale: string) => {
      // Guardar preferencia en localStorage
      localStorage.setItem("language", newLocale);

      // Forzar una navegación completa para limpiar cache de traducciones
      const newUrl = `/${newLocale}${pathname}`;
      window.location.href = newUrl;
    },
    [pathname],
  );

  return {
    locale,
    changeLanguage,
  };
}
