import * as React from "react";
import { useTranslations } from "next-intl";

import AccordionComponent from "@/components/accordion/Accordion";
import DialogIcon from "@/common/icons/dialog/DialogIcon";

export default function FaqSection() {
  const t = useTranslations("home.faq");
  const faqs = [
    {
      id: "1",
      title: t("items.what.title"),
      content: t("items.what.content"),
    },
    {
      id: "2",
      title: t("items.register.title"),
      content: t("items.register.content"),
    },
    {
      id: "3",
      title: t("items.devices.title"),
      content: t("items.devices.content"),
    },
    {
      id: "4",
      title: t("items.cancel.title"),
      content: t("items.cancel.content"),
    },
  ];

  return (
    <section className="w-full flex flex-col items-center md:flex-row gap-10 md:gap-10 mx-auto max-w-6xl my-30 md:my-40 wrap">
      <div className="text-5xl flex-1">
        <div className="bg-primary text-base text-[#2D0A2D] px-4 py-2 rounded-full inline-flex gap-2 mb-4">
          <DialogIcon />
          <span className="font-semibold">{t("badge")}</span>
        </div>
        <p className="font-bold mb-1">{t("title")}</p>
        <p className="font-bold mb-4">{t("subtitle")}</p>
        <p className="text-lg">{t("description")}</p>
      </div>
      <div className="w-full flex flex-1 flex-col md:flex-row gap-5 md:gap-20 mx-auto">
        <section className="w-full md:px-0 lg:px-10">
          <AccordionComponent items={faqs} />
        </section>
      </div>
    </section>
  );
}
