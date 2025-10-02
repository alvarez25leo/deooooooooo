"use client";

import { useTheme as useNextTheme } from "next-themes";
import { useEffect, useState } from "react";

export type Theme = "light" | "dark" | "system";

export function useTheme() {
  const { theme, setTheme, systemTheme, resolvedTheme } = useNextTheme();
  const [mounted, setMounted] = useState(false);

  // useEffect only runs on the client, so now we can safely show the UI
  useEffect(() => {
    setMounted(true);
  }, []);

  // Debug theme changes
  useEffect(() => {
    if (mounted) {
      console.log(
        "🎨 Tema actual:",
        theme,
        "| Resuelto:",
        resolvedTheme,
        "| Sistema:",
        systemTheme,
      );
    }
  }, [theme, resolvedTheme, systemTheme, mounted]);

  const changeTheme = (newTheme: Theme) => {
    console.log("🔄 Cambiando tema de", theme, "a", newTheme);
    console.log("🔄 Llamando setTheme con:", newTheme);
    setTheme(newTheme);

    // Verificar que el tema se cambió
    setTimeout(() => {
      console.log("🔄 Tema después del cambio:", theme);
    }, 100);
  };

  const getCurrentTheme = (): "light" | "dark" => {
    if (!mounted) return "light";

    if (theme === "system") {
      return systemTheme === "dark" ? "dark" : "light";
    }

    return theme === "dark" ? "dark" : "light";
  };

  const isDark = getCurrentTheme() === "dark";
  const isLight = getCurrentTheme() === "light";
  const isSystem = theme === "system";

  return {
    theme: theme as Theme,
    systemTheme,
    resolvedTheme,
    mounted,
    changeTheme,
    getCurrentTheme,
    isDark,
    isLight,
    isSystem,
  };
}
