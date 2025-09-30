"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/contexts/UserContext";

/** Controla el menú de usuario y acciones de perfil/logout con locale */
export function useUserMenu(locale: string) {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const router = useRouter();
  const { logout } = useUser();

  function toggleUserMenu() {
    setShowUserMenu((v) => !v);
  }

  function closeUserMenu() {
    setShowUserMenu(false);
  }

  function handleProfileClick() {
    closeUserMenu();
    router.push(`/${locale}/dashboard`);
  }

  function handleLogout() {
    closeUserMenu();
    logout();
    router.push(`/${locale}`);
  }

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      const el = e.target as Element;
      if (showUserMenu && !el.closest(".user-menu-container")) {
        setShowUserMenu(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [showUserMenu]);

  return {
    showUserMenu,
    toggleUserMenu,
    closeUserMenu,
    handleProfileClick,
    handleLogout,
  };
}
