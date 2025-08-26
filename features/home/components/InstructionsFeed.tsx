"use client";

import * as React from "react";
import LearningBubble from "./LearningBubble";
import SineFloat from "@/components/animations/SineFloat";

export default function InstructionsFeed () {
    const instructions = [
        {
            title: "Regístrate en segundos",
            avatar: "/instructions/account.gif",
            text: "Deja tu nombre, correo y WhatsApp. Nada más.",
            logoPosition: "left" as const
        },
        {
            title: "Personaliza tu experiencia",
            avatar: "/instructions/setting.gif",
            text: "Elige qué temas quieres aprender, cómo prefieres que te hable tu bot y cada cuánto recibir mensajes.",
            logoPosition: "left" as const
        },
        {
            title: "Aprende directo en WhatsApp Cam",
            avatar: "/instructions/check.gif",
            text: "Recibe conceptos claros, ejemplos y recordatorios prácticos en tu chat favorito.",
            logoPosition: "left" as const
        },
    ];
        const AMPLITUDE = 20;
    const DURATION = 4.2;

    return (
        <section className="w-full flex flex-col items-center gap-5 mx-auto max-w-6xl px-10 md:px-0 lg:px-20">
            {instructions.map((instruction, index) => (
                <SineFloat
                    key={index}
                    inverted={index === 1}
                    amplitude={AMPLITUDE}
                    duration={DURATION}
                    orientation="horizontal"
                    className="w-full"
                >
                    <LearningBubble
                        className="w-full bg-white/20 shadow-xl shadow-black/5 p-2"
                        title={instruction.title}
                        avatar={instruction.avatar}
                        text={instruction.text}
                        logoPosition={instruction.logoPosition}
                    />
                </SineFloat>

            ))}
        </section>
    );
}