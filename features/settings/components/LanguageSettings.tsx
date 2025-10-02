"use client";

import { useState, useEffect } from "react";
import { Card, CardBody } from "@heroui/card";
import { useLanguage } from "@/hooks/useLanguage";
import { useTranslations } from "next-intl";

export default function LanguageSettings() {
  const { locale, changeLanguage } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);
  const t = useTranslations();

  const handleLanguageChange = async (languageCode: string) => {
    console.log(
      "Language change clicked:",
      languageCode,
      "Current locale:",
      locale,
    );

    if (languageCode === locale) {
      console.log("Same language, no change needed");
      return; // No hacer nada si es el mismo idioma
    }

    setIsLoading(true);

    try {
      // Simular un pequeño delay para mostrar el loading
      await new Promise((resolve) => setTimeout(resolve, 300));

      // Cambiar el idioma usando next-intl
      console.log("Changing language to:", languageCode);
      changeLanguage(languageCode);
    } catch (error) {
      console.error("Error changing language:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const languages = [
    {
      code: "es",
      name: t("settings.language.languages.es.name"),
      nativeName: t("settings.language.languages.es.nativeName"),
      flag: "🇪🇸",
      description: t("settings.language.languages.es.description"),
    },
    {
      code: "en",
      name: t("settings.language.languages.en.name"),
      nativeName: t("settings.language.languages.en.nativeName"),
      flag: "🇺🇸",
      description: t("settings.language.languages.en.description"),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            {t("settings.language.title")}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {t("settings.language.description")}
          </p>
        </div>

        <div className="grid gap-4">
          {languages.map((language) => (
            <Card
              key={language.code}
              className={`cursor-pointer transition-all ${
                locale === language.code
                  ? "ring-2 ring-primary bg-primary/5"
                  : "hover:bg-gray-50 dark:hover:bg-gray-800"
              }`}
            >
              <CardBody
                className="p-4"
                onClick={() => handleLanguageChange(language.code)}
              >
                <div className="flex items-center gap-4">
                  <div className="text-2xl">{language.flag}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        {language.name}
                      </h4>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        ({language.nativeName})
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {language.description}
                    </p>
                  </div>
                  <div className="flex items-center">
                    <div
                      className={`w-4 h-4 rounded-full border-2 ${
                        locale === language.code
                          ? "border-primary bg-primary"
                          : "border-gray-300 dark:border-gray-600"
                      }`}
                    >
                      {locale === language.code && (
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
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <svg
              className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <div>
              <h4 className="font-medium text-blue-900 dark:text-blue-100">
                {t("settings.language.infoTitle")}
              </h4>
              <p className="text-sm text-blue-800 dark:text-blue-200 mt-1">
                {t("settings.language.infoDescription")}
              </p>
            </div>
          </div>
        </div>
      </div>

      {isLoading && (
        <div className="text-center py-4">
          <div className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
            {t("settings.language.applying")}
          </div>
        </div>
      )}
    </div>
  );
}
