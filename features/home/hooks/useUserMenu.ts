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
    router.push(`/${locale}/profile`);
  }

  function handleDashboardClick() {
    closeUserMenu();
    router.push(`/${locale}/dashboard`);
  }

  function handleSettingsClick() {
    closeUserMenu();
    // Por ahora redirigimos a profile, pero podrías crear una página de configuración específica
    router.push(`/${locale}/profile`);
  }

  function handleLogout() {
    closeUserMenu();
    logout();
    router.push(`/${locale}`);
  }

  function getInitials(name?: string | null): string {
    if (!name?.trim()) return 'VO';
    
    const parts = name.trim().split(/\s+/).filter(Boolean);
    
    return parts.length === 1 
      ? parts[0].substring(0, 2).toUpperCase()
      : `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }

  function getDisplayName(name?: string) {
    return name?.trim().split(/\s+/, 2).join(' ') || "Usuario";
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
    handleDashboardClick,
    handleSettingsClick,
    handleLogout,
    getInitials,
    getDisplayName,
  };
}
