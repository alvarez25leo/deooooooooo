"use client";

import { useState, useEffect } from "react";
import { Button } from "@heroui/button";
import { Card, CardBody } from "@heroui/card";
import { Switch } from "@heroui/switch";
import { useTranslations } from "next-intl";

export default function ThemeSettings() {
  const [theme, setTheme] = useState<"light" | "dark" | "system">("system");
  const [isLoading, setIsLoading] = useState(false);
  const t = useTranslations();

  // Simular carga del tema actual
  useEffect(() => {
    // Aquí cargarías el tema desde localStorage o cookies
    const savedTheme =
      (localStorage.getItem("theme") as "light" | "dark" | "system") ||
      "system";
    setTheme(savedTheme);
  }, []);

  const handleThemeChange = async (newTheme: "light" | "dark" | "system") => {
    setIsLoading(true);

    try {
      // Simular llamada a API
      await new Promise((resolve) => setTimeout(resolve, 500));

      setTheme(newTheme);
      localStorage.setItem("theme", newTheme);

      // Aplicar el tema
      if (newTheme === "system") {
        const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
          .matches
          ? "dark"
          : "light";
        document.documentElement.classList.toggle(
          "dark",
          systemTheme === "dark",
        );
      } else {
        document.documentElement.classList.toggle("dark", newTheme === "dark");
      }
    } catch (error) {
      alert("Error changing theme");
    } finally {
      setIsLoading(false);
    }
  };

  const themeOptions = [
    {
      id: "light",
      name: t("settings.theme.themes.light.name"),
      description: t("settings.theme.themes.light.description"),
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
          />
        </svg>
      ),
    },
    {
      id: "dark",
      name: t("settings.theme.themes.dark.name"),
      description: t("settings.theme.themes.dark.description"),
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
          />
        </svg>
      ),
    },
    {
      id: "system",
      name: t("settings.theme.themes.system.name"),
      description: t("settings.theme.themes.system.description"),
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            {t("settings.theme.title")}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {t("settings.theme.description")}
          </p>
        </div>

        <div className="grid gap-4">
          {themeOptions.map((option) => (
            <Card
              key={option.id}
              className={`cursor-pointer transition-all ${
                theme === option.id
                  ? "ring-2 ring-primary bg-primary/5"
                  : "hover:bg-gray-50 dark:hover:bg-gray-800"
              }`}
              onClick={() =>
                handleThemeChange(option.id as "light" | "dark" | "system")
              }
            >
              <CardBody className="p-4">
                <div className="flex items-center gap-4">
                  <div
                    className={`p-2 rounded-lg ${
                      theme === option.id
                        ? "bg-primary/10 text-primary"
                        : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                    }`}
                  >
                    {option.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      {option.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {option.description}
                    </p>
                  </div>
                  <div className="flex items-center">
                    <div
                      className={`w-4 h-4 rounded-full border-2 ${
                        theme === option.id
                          ? "border-primary bg-primary"
                          : "border-gray-300 dark:border-gray-600"
                      }`}
                    >
                      {theme === option.id && (
                        <div className="w-full h-full rounded-full bg-white scale-50"></div>
                      )}
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-medium text-gray-900 dark:text-white">
              {t("settings.theme.smoothTransitions")}
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {t("settings.theme.smoothTransitionsDescription")}
            </p>
          </div>
          <Switch defaultSelected size="sm" color="primary" />
        </div>
      </div>

      {isLoading && (
        <div className="text-center py-4">
          <div className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
            {t("settings.theme.applying")}
          </div>
        </div>
      )}
    </div>
  );
}
