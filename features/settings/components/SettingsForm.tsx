"use client";

import { useState } from "react";
import { Card, CardBody } from "@heroui/card";
import { Tabs, Tab } from "@heroui/tabs";
import { useTranslations } from "next-intl";

import { PasswordSettings, ThemeSettings, LanguageSettings } from "./index";

export default function SettingsForm() {
  const [activeSection, setActiveSection] = useState<string>("password");
  const t = useTranslations();

  const sections = [
    {
      id: "password",
      title: t("settings.tabs.password"),
      icon: (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>
      ),
    },
    {
      id: "theme",
      title: t("settings.tabs.theme"),
      icon: (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z"
          />
        </svg>
      ),
    },
    {
      id: "language",
      title: t("settings.tabs.language"),
      icon: (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
          />
        </svg>
      ),
    },
  ];

  const renderActiveSection = () => {
    switch (activeSection) {
      case "password":
        return <PasswordSettings />;
      case "theme":
        return <ThemeSettings />;
      case "language":
        return <LanguageSettings />;
      default:
        return <PasswordSettings />;
    }
  };

  return (
    <div className="w-full">
      {/* Tabs Navigation */}
      <Tabs
        aria-label={t("settings.tabs.settings")}
        selectedKey={activeSection}
        onSelectionChange={(key) => setActiveSection(key as string)}
        className="w-full"
        classNames={{
          tabList:
            "gap-2 w-full relative rounded-none p-0 border-b border-gray-200 dark:border-gray-700",
          cursor: "hidden",
          tab: "max-w-fit px-4 py-3 h-12 rounded-t-lg transition-all duration-200",
          tabContent:
            "group-data-[selected=true]:text-primary group-data-[selected=true]:font-semibold text-gray-600 dark:text-gray-400 group-data-[selected=true]:bg-primary/5",
        }}
      >
        {sections.map((section) => (
          <Tab
            key={section.id}
            title={
              <div className="flex items-center gap-2">
                <span className="group-data-[selected=true]:text-primary text-gray-500 dark:text-gray-400 transition-colors">
                  {section.icon}
                </span>
                <span>{section.title}</span>
              </div>
            }
          />
        ))}
      </Tabs>

      {/* Tab Content */}
      <div className="mt-6">
        <Card>
          <CardBody className="p-6">{renderActiveSection()}</CardBody>
        </Card>
      </div>
    </div>
  );
}
