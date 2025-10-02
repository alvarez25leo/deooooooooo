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
      {/* Trigger button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-lg shadow-sm hover:bg-white hover:shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20"
        aria-label="Select language"
      >
        <div className="scale-75">{currentLanguage.flag}</div>
        <ArrowDownIcon
          className={`w-3 h-3 text-gray-500 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute top-full mt-1 right-0 bg-white/95 backdrop-blur-sm border border-gray-200 rounded-lg shadow-lg py-1 min-w-[140px] z-50 animate-in slide-in-from-top-2 duration-200">
          {languages.map((language) => (
            <button
              key={language.code}
              onClick={() => handleLanguageChange(language.code)}
              className={`w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-gray-50 transition-colors duration-150 ${
                locale === language.code
                  ? "bg-primary/5 text-primary font-medium"
                  : "text-gray-700"
              }`}
            >
              <div className="scale-75">{language.flag}</div>
              <span className="text-xs">{language.name}</span>
              {locale === language.code && (
                <div className="ml-auto w-1.5 h-1.5 bg-primary rounded-full"></div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
