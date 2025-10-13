import * as React from "react";
import { useTranslations } from "next-intl";

import AccordionComponent from "@/components/accordion/Accordion";
import DialogIcon from "@/common/icons/dialog/DialogIcon";
import HeadlineRise from "@/components/animations/HeadlineRise";

export default function FaqSection() {
  const t = useTranslations("home.faq");
  const faqs = [
    {
      id: "1",
      title: t("items.faq1.title"),
      content: t("items.faq1.content"),
    },
    {
      id: "2",
      title: t("items.faq2.title"),
      content: t("items.faq2.content"),
    },
    {
      id: "3",
      title: t("items.faq3.title"),
      content: t("items.faq3.content"),
    },
    {
      id: "4",
      title: t("items.faq4.title"),
      content: t("items.faq4.content"),
    },
    {
      id: "5",
      title: t("items.faq5.title"),
      content: t("items.faq5.content"),
    },
    {
      id: "6",
      title: t("items.faq6.title"),
      content: t("items.faq6.content"),
    },
  ];

  return (
    <section className="w-full flex flex-col items-start md:flex-row gap-10 md:gap-10 mx-auto max-w-6xl my-30 md:my-40 wrap">
      <div className="text-5xl flex-1">
        <div className="bg-primary text-base text-[#2D0A2D] px-4 py-2 rounded-full inline-flex gap-2 mb-4">
          <DialogIcon />
          <span className="font-semibold">{t("badge")}</span>
        </div>
        <HeadlineRise from="left">
          <h2>
            <span className="font-bold">{t("title")}</span>
            <span className="font-extralight">{t("subtitle")}</span>
          </h2>
        </HeadlineRise>
        <HeadlineRise from="left">
          <div className="text-lg font-normal text-gray-600 leading-relaxed mt-6">
            <p>{t("description1")}</p>
            <p>{t("description2")}</p>
          </div>
      </HeadlineRise>
      </div>
      <div className="w-full flex flex-1 flex-col md:flex-row gap-5 md:gap-20 mx-auto">
        <section className="w-full md:px-0 lg:px-10">
          <AccordionComponent items={faqs} />
        </section>
      </div>
    </section>
  );
}
