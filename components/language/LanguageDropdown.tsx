"use client";

import React, { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import USAFlagIcon from "@/common/icons/flags/USAFlagIcon";
import SpainFlagIcon from "@/common/icons/flags/SpainFlagIcon";
import ArrowDownIcon from "@/common/icons/arrows/ArrowDownIcon";

interface LanguageOption {
  code: string;
  name: string;
  flag: React.ReactNode;
}

const languages: LanguageOption[] = [
  {
    code: "en",
    name: "English",
    flag: <USAFlagIcon />,
  },
  {
    code: "es",
    name: "Español",
    flag: <SpainFlagIcon />,
  },
];

export default function LanguageDropdown() {
  const { locale, changeLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLanguage =
    languages.find((lang) => lang.code === locale) || languages[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLanguageChange = (languageCode: string) => {
    changeLanguage(languageCode);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Trigger button - Circular */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 dark:from-primary/30 dark:to-primary/20 backdrop-blur-md border border-primary/30 dark:border-primary/40 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:ring-offset-2 dark:focus:ring-offset-dark group"
        aria-label="Select language"
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/80 to-white/60 dark:from-dark/80 dark:to-dark/60 backdrop-blur-sm"></div>
        <div className="relative z-10 flex items-center justify-center w-full h-full">
          <div className="scale-75 group-hover:scale-90 transition-transform duration-300">
            {currentLanguage.flag}
          </div>
        </div>
        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary/90 dark:bg-primary rounded-full flex items-center justify-center shadow-lg">
          <ArrowDownIcon
            className={`w-2 h-2 text-white transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </div>
      </button>

      {/* Dropdown menu - Circular */}
      {isOpen && (
        <div className="absolute top-full mt-3 right-0 bg-white/95 dark:bg-dark/95 backdrop-blur-xl border border-primary/20 dark:border-primary/30 rounded-2xl shadow-2xl py-2 min-w-[160px] z-50 animate-in slide-in-from-top-2 fade-in duration-300">
          {languages.map((language, index) => (
            <button
              key={language.code}
              onClick={() => handleLanguageChange(language.code)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gradient-to-r hover:from-primary/10 hover:to-primary/5 dark:hover:from-primary/20 dark:hover:to-primary/10 transition-all duration-200 group ${
                locale === language.code
                  ? "bg-gradient-to-r from-primary/15 to-primary/10 dark:from-primary/25 dark:to-primary/15"
                  : "text-gray-700 dark:text-gray-300"
              }`}
              style={{
                borderRadius:
                  index === 0
                    ? "16px 16px 8px 8px"
                    : index === languages.length - 1
                      ? "8px 8px 16px 16px"
                      : "8px",
              }}
            >
              <div className="relative">
                <div className="scale-75 group-hover:scale-90 transition-transform duration-200">
                  {language.flag}
                </div>
                {locale === language.code && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                )}
              </div>
              <span
                className={`text-sm font-medium transition-colors duration-200 ${
                  locale === language.code
                    ? "text-primary dark:text-primary"
                    : "text-gray-700 dark:text-gray-300 group-hover:text-primary dark:group-hover:text-primary"
                }`}
              >
                {language.name}
              </span>
              {locale === language.code && (
                <div className="ml-auto w-2 h-2 bg-primary rounded-full animate-pulse shadow-lg"></div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
