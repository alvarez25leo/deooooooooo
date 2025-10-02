"use client";

import * as React from "react";
import { useTranslations } from "next-intl";

import LearningBubble from "./LearningBubble";

export default function MoreBenefitsSectionFeed() {
  const t = useTranslations("home.moreBenefits");
  const instructions = [
    {
      title: t("items.access.title"),
      avatar: "/illustrations/emoji-phone.webp",
      text: t("items.access.description"),
      logoPosition: "left" as const,
    },
    {
      title: t("items.fast.title"),
      avatar: "/illustrations/emoji-ray.webp",
      text: t("items.fast.description"),
      logoPosition: "left" as const,
    },
    {
      title: t("items.personalized.title"),
      avatar: "/illustrations/emoji-happy.webp",
      text: t("items.personalized.description"),
      logoPosition: "left" as const,
    },
    {
      title: t("items.reminders.title"),
      avatar: "/illustrations/emoji-watch.webp",
      text: t("items.reminders.description"),
      logoPosition: "left" as const,
    },
  ];

  return (
    <section className="w-full flex flex-col items-center gap-5 mx-auto max-w-6xl mb-0 md:mb-10 ">
      {instructions.map((instruction, index) => (
        <div
          key={index}
          className={index % 2 === 1 ? "w-full lg:ml-50" : "w-full"}
        >
          <LearningBubble
            avatar={instruction.avatar}
            className="max-w-sm mx-auto"
            logoPosition={instruction.logoPosition}
            text={instruction.text}
            title={instruction.title}
          />
        </div>
      ))}
    </section>
  );
}
