import * as React from "react";
import { useTranslations } from "next-intl";

import InstructionsFeed from "@/features/home/components/InstructionsFeed";
import HeadlineRise from "@/components/animations/HeadlineRise";

export default function InstructionsSection() {
  const t = useTranslations("home.instructions");
  return (
    <section className="w-full flex flex-col items-center md:flex-row gap-10 md:gap-10 mx-auto max-w-6xl my-30 md:my-40 wrap">
      <div className="text-5xl flex-1">
        <HeadlineRise from="left">
          <h2>
            <span className="font-bold">{t("title")}</span>
            <span className="font-extralight">{t("subtitle")}</span>
          </h2>
        </HeadlineRise>
      </div>
      <div className="flex flex-1 flex-col md:flex-row gap-5 md:gap-20 mx-auto">
        <InstructionsFeed />
      </div>
    </section>
  );
}
