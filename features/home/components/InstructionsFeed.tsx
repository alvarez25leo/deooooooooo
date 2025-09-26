"use client";

import * as React from "react";

import LearningBubble from "./LearningBubble";

import SineFloat from "@/components/animations/SineFloat";

export default function InstructionsFeed() {
  const instructions = [
    {
      title: "Regístrate en segundos",
      avatar: "/instructions/account.gif",
      text: "Deja tu nombre, correo y WhatsApp. Nada más.",
      logoPosition: "left" as const,
    },
    {
      title: "Personaliza tu experiencia",
      avatar: "/instructions/setting.gif",
      text: "Elige qué temas quieres aprender, cómo prefieres que te hable tu bot y cada cuánto recibir mensajes.",
      logoPosition: "left" as const,
    },
    {
      title: "Aprende directo en WhatsApp Cam",
      avatar: "/instructions/check.gif",
      text: "Recibe conceptos claros, ejemplos y recordatorios prácticos en tu chat favorito.",
      logoPosition: "left" as const,
    },
  ];
  const AMPLITUDE = 20;
  const DURATION = 4.2;

  return (
    <section className="w-full flex flex-col items-center gap-5 mx-auto max-w-6xl px-10 md:px-0 lg:px-20">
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
