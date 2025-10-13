import * as React from "react";
import { useTranslations } from "next-intl";

import FormRegister from "./FormRegister";

import HeadlineRise from "@/components/animations/HeadlineRise";

export default function RegisterSection() {
  const t = useTranslations("registerSection");
  return (
    <section className="w-full flex flex-col items-center md:flex-row gap-10 md:gap-15 mx-auto max-w-6xl my-30 md:my-15">
      <div className="text-white flex flex-1 flex-col gap-2">
        <div className="text-5xl">
          <HeadlineRise from="left">
            <h2>
              <span className="font-bold">{t("title")}</span>
              <span className="font-extralight">{t("subtitle")}</span>
            </h2>
          </HeadlineRise>
        </div>
        <HeadlineRise from="left">
          <p className="mt-8">{t("description1")}</p>
          <p className="mt-2">{t("description2")}</p>
        </HeadlineRise>
      </div>
      <div className="w-full flex flex-1 flex-col md:flex-row gap-5 md:gap-20">
        <div className="w-full rounded-2xl p-6 md:p-8 shadow-2xl shadow-[0px_-31px_126.4px_-6px_#FD88FF4D] bg-dark/80">
          <FormRegister origin="footer" />
        </div>
      </div>
    </section>
  );
}
