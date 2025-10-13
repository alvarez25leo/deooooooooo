import * as React from "react";
import { useTranslations } from "next-intl";

import MoreBenefitsSectionFeed from "@/features/home/components/MoreBenefitsSectionFeed";
import HeadlineRise from "@/components/animations/HeadlineRise";

export default function MoreBenefitsSection() {
  const t = useTranslations("home.moreBenefits");
  return (
    <section className="w-full flex flex-col items-center gap-12 mx-auto max-w-6xl my-30 md:my-40 px-4 md:px-0">
      <div className="w-full">
      <HeadlineRise from="up">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          <span className="font-bold">{t("title")}</span>
          <span className="font-extralight">{t("subtitle")}</span>
        </h2>
      </HeadlineRise>
      <HeadlineRise from="up">
        <p className="text-lg font-normal text-gray-600 leading-relaxed">
          {t("description")}
        </p>
      </HeadlineRise>
      </div>
      <div className="w-full flex flex-col items-center md:items-start md:flex-row gap-10 md:gap-10 mx-auto max-w-6xl">
        <div className="flex-1">
          <MoreBenefitsSectionFeed />
        </div>
        <div className="flex-1 flex flex-col items-center justify-center">
          <img
            alt="Ilustración de notificación"
            className="w-[70%] h-auto mx-auto"
            src="/illustrations/notification.gif"
          />
          <img
            alt="Conversación en WhatsApp"
            className="w-full h-auto mx-auto"
            src="/illustrations/phone.webp"
          />
        </div>
      </div>
    </section>
  );
}
