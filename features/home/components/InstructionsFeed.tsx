"use client";

import * as React from "react";
import { useTranslations } from "next-intl";

import LearningBubble from "./LearningBubble";

import SineFloat from "@/components/animations/SineFloat";

export default function InstructionsFeed() {
  const t = useTranslations("home.instructions");
  const instructions = [
    {
      title: t("items.register.title"),
      avatar: "/instructions/account.gif",
      text: t("items.register.description"),
      logoPosition: "left" as const,
    },
    {
      title: t("items.personalize.title"),
      avatar: "/instructions/setting.gif",
      text: t("items.personalize.description"),
      logoPosition: "left" as const,
    },
    {
      title: t("items.learn.title"),
      avatar: "/instructions/check.gif",
      text: t("items.learn.description"),
      logoPosition: "left" as const,
    },
  ];
  const AMPLITUDE = 20;
  const DURATION = 4.2;

  return (
    <section className="w-full flex flex-col items-center gap-5 mx-auto max-w-6xl px-10 md:px-0 lg:px-10">
      {instructions.map((instruction, index) => (
        <SineFloat
          key={index}
          amplitude={AMPLITUDE}
          className="w-full"
          duration={DURATION}
          inverted={index === 1}
          orientation="horizontal"
        >
          <LearningBubble
            avatar={instruction.avatar}
            className="bg-white/40 shadow-black/5 p-2"
            logoPosition={instruction.logoPosition}
            text={instruction.text}
            title={instruction.title}
          />
        </SineFloat>
      ))}
    </section>
  );
}
