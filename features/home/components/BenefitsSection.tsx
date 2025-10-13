import * as React from "react";
import { useTranslations } from "next-intl";

import HeadlineRise from "@/components/animations/HeadlineRise";

export default function BenefitsSection() {
  const t = useTranslations("home.benefits");
  const benefits = [
    {
      title: t("items.personalized.title"),
      description: t("items.personalized.description"),
      icon: "🧠",
      gradient: "from-purple-500 to-primary",
    },
    {
      title: t("items.natural.title"),
      description: t("items.natural.description"),
      icon: "💬",
      gradient: "from-purple-500 to-primary",
    },
    {
      title: t("items.micro.title"),
      description: t("items.micro.description"),
      icon: "⚡",
      gradient: "from-purple-500 to-primary",
    },
    {
      title: t("items.repetition.title"),
      description: t("items.repetition.description"),
      icon: "📱",
      gradient: "from-purple-500 to-primary",
    },
  ];

  return (
    <section className="w-full flex flex-col justify-center gap-5 md:gap-20 mx-auto max-w-6xl my-30 md:my-40">
      <div className="flex items-end gap-10 md:gap-30 flex-col md:flex-row">
        <div className="text-5xl flex-1">
          <HeadlineRise from="left">
            <span className="font-bold">{t("title")}</span>
            <span className="font-extralight">{t("subtitle")}</span>
          </HeadlineRise>
        </div>
        <div className="font-semibold text-xl flex-1">
          <HeadlineRise from="right">
            <div className="md:pl-30 text-justify">
              <p>{t("description1")}</p>
              <p>{t("description2")}</p>
            </div>
          </HeadlineRise>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {benefits.map((benefit, idx) => {
          const IconComponent = benefit.icon;
          return (
            <div
              key={idx}
              className="flex flex-1 flex-row md:flex-col gap-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-4 border border-gray-200 dark:border-gray-700 w-full h-full auto-rows-fr"
            >
              {/* Icono con gradiente */}
              <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${benefit.gradient} p-3 shadow-md ring-4 ring-white/40`}
              >
                {IconComponent && (
                  <span className="w-full h-full text-white flex items-center justify-center text-2xl">
                    {IconComponent}
                  </span>
                )}
              </div>
              {/* Contenido */}
              <HeadlineRise from="up">
                <div className="flex flex-1 flex-col gap-4">
                  <div className="font-bold text-xl">{benefit.title}</div>
                  <div
                    className={`h-1 w-12 bg-gradient-to-r ${benefit.gradient} rounded-full`}
                  ></div>
                  <p className="text-sm text-justify text-gray-700">
                    {benefit.description}
                  </p>
                </div>
              </HeadlineRise>
            </div>
          );
        })}
      </div>
    </section>
  );
}
