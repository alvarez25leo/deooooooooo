"use client";

import * as React from "react";
import { useTranslations } from "next-intl";

import LearningBubble from "./LearningBubble";
import { formatBoldText } from "@/utils/textFormatting";

import SineFloat from "@/components/animations/SineFloat";

export default function LearningFeed() {
  const t = useTranslations("home.learning");
  const AMPLITUDE = 14;
  const DURATION = 4.2;

  // Debug: Check what t function returns
  console.log("LearningFeed - t function:", t);
  console.log("LearningFeed - t type:", typeof t);

  // Get raw translations first
  const rawChurnQuestion =
    t("items.churn.question") || "¿Qué significa churn rate en ventas?";
  const rawBenchmarkQuestion =
    t("items.benchmark.question") || "¿Qué es un benchmark?";
  const rawCtaQuestion =
    t("items.cta.question") || "Dame un ejemplo de call to action";
  const rawCtaAnswer =
    t("items.cta.answer") || "Un CTA es una frase que invita a actuar.";

  // Debug: Check raw translations
  console.log("Raw translations:", {
    rawChurnQuestion,
    rawBenchmarkQuestion,
    rawCtaQuestion,
    rawCtaAnswer,
  });

  // Get translations as strings for HTML rendering with fallbacks
  const churnQuestion = formatBoldText(rawChurnQuestion);
  const churnAnswer =
    t("items.churn.answer") ||
    "Es la tasa de clientes que dejan de usar tu servicio en un período.";
  const benchmarkQuestion = formatBoldText(rawBenchmarkQuestion);
  const benchmarkAnswer =
    t("items.benchmark.answer") ||
    "Es comparar tu desempeño con el de empresas referentes de tu sector.";
  const ctaQuestion = formatBoldText(rawCtaQuestion);
  const ctaAnswer = formatBoldText(rawCtaAnswer);

  // Debug: Check what translations return
  console.log("LearningFeed - translations:", {
    churnQuestion,
    churnAnswer,
    benchmarkQuestion,
    benchmarkAnswer,
    ctaQuestion,
    ctaAnswer,
  });

  const learningSections = [
    [
      {
        userName: "Carlos Rodriguez",
        userAvatar: "/users/user1.webp",
        text: churnQuestion,
        logoPosition: "left" as const,
      },
      {
        userName: "Vocaria",
        userAvatar: "/users/vocaria.webp",
        text: churnAnswer,
        logoPosition: "right" as const,
      },
    ],
    [
      {
        userName: "Paul Cam",
        userAvatar: "/users/user2.webp",
        text: benchmarkQuestion,
        logoPosition: "left" as const,
      },
      {
        userName: "Vocaria",
        userAvatar: "/users/vocaria.webp",
        text: benchmarkAnswer,
        logoPosition: "right" as const,
      },
    ],
    [
      {
        userName: "Andrea De Las Casas",
        userAvatar: "/users/user3.webp",
        text: ctaQuestion,
        logoPosition: "left" as const,
      },
      {
        userName: "Vocaria",
        userAvatar: "/users/vocaria.webp",
        text: ctaAnswer,
        logoPosition: "right" as const,
      },
    ],
  ];

  return (
    <section className="w-full flex justify-center gap-5 mx-auto max-w-6xl overflow-visible">
      {learningSections.map((section, index) => (
        <SineFloat
          key={index}
          amplitude={AMPLITUDE}
          className={`${index === 1 ? "mt-10" : ""} ${index === 1 ? "" : "hidden md:flex"} flex flex-col gap-2`}
          duration={DURATION}
          inverted={index === 1}
          orientation="vertical"
        >
          {section.map((bubble, bubbleIndex) => (
            <LearningBubble
              key={bubbleIndex}
              avatar={bubble.userAvatar}
              className="max-w-sm"
              logoPosition={bubble.logoPosition}
              text={bubble.text}
              title={bubble.userName}
            />
          ))}
        </SineFloat>
      ))}
    </section>
  );
}
