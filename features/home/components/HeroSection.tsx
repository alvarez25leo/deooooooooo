"use client";
import * as React from "react";
import { useTranslations } from "next-intl";

import CTAButton from "@/features/home/components/CTAButton";
import LearningFeed from "@/features/home/components/LearningFeed";
import FormRegister from "@/features/auth/components/FormRegister";
import { useCtaStore } from "@/features/auth/stores/cta";
import HeadlineRise from "@/components/animations/HeadlineRise";

export default function HeroSection() {
  const t = useTranslations("home.hero");
  const startedFromCta = useCtaStore((s) => s.startedFromCta);
  const setStartedFromCta = useCtaStore((s) => s.setStartedFromCta);
  const handleShowRegister = () => {
    if (!startedFromCta) {
      setStartedFromCta(true);
    }
  };

  return (
    <section className="w-full flex gap-2 items-center justify-center flex-col">
      {!startedFromCta && (
        <h1 className="text-purple-600 border border-purple-200 shadow-lg px-5 py-2.5 rounded-full font-bold text-center mb-4 uppercase">
          🚀 {t("badge")}
        </h1>
      )}

      <HeadlineRise from="up">
        <h2 className="text-center text-5xl max-w-2xl mx-auto font-bold font-namdhinggo">
          <span className="block">{t("title1")}</span>
          <span className="block">{t("title2")}</span>
        </h2>
      </HeadlineRise>

      {!startedFromCta ? (
        <>
          <HeadlineRise from="up">
            <h3 className="text-center max-w-2xl text-lg my-2 whitespace-pre-line)">
              {t("description")}
            </h3>
          </HeadlineRise>
          <CTAButton
            animate={true}
            className="mt-4 bg-primary bg-gradient-to-r from-primary to-purple-500 text-white"
            text={t("cta")}
            onClick={handleShowRegister}
          />
          <LearningFeed />
        </>
      ) : (
        <div className="w-full mx-auto max-w-7xl pt-10 px-0 md:px-6">
          <div
            className="w-full rounded-2xl p-6 md:p-8 bg-white/70"
            style={{
              boxShadow:
                "0px 8px 45.1px 34px #FD88FF26, 0px -8px 45px 34px #FFA88826",
            }}
          >
            <FormRegister />
          </div>
        </div>
      )}
    </section>
  );
}
