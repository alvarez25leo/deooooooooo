"use client";

import * as React from "react";
import LearningBubble from "./LearningBubble";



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

    return (
        <section className="w-full flex flex-col items-center gap-5 mx-auto max-w-6xl">
            {instructions.map((instruction, index) => (
                <div
                    key={index}
                    className={
                        index === 1
                            ? "w-full lg:ml-32"
                            : "w-full"
                    }
                >
                    <LearningBubble
                        className="max-w-sm mx-auto bg-white/20 shadow-xl shadow-black/5"
                        title={instruction.title}
                        avatar={instruction.avatar}
                        text={instruction.text}
                        logoPosition={instruction.logoPosition}
                    />
                </div>
            ))}
        </section>
    );
}