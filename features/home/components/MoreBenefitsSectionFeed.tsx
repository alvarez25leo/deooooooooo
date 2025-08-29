"use client";

import * as React from "react";
import LearningBubble from "./LearningBubble";



export default function InstructionsFeed () {
    const instructions = [
        {
            title: " Fácil acceso:",
            avatar: "/illustrations/emoji-phone.webp",
            text: "Todo llega directo a tu WhatsApp.",
            logoPosition: "left" as const
        },
        {
            title: "Aprendizaje rápido:",
            avatar: "/illustrations/emoji-ray.webp",
            text: "Conceptos en minutos, no en horas.",
            logoPosition: "left" as const
        },
        {
            title: "Aprende Contenido personalizado:",
            avatar: "/illustrations/emoji-happy.webp",
            text: "Según tus intereses y tu estilo.",
            logoPosition: "left" as const
        },
        {
            title: "Recordatorios automáticos:",
            avatar: "/illustrations/emoji-watch.webp",
            text: "Para que no pierdas la constancia.",
            logoPosition: "left" as const
        },
    ];

    return (
        <section className="w-full flex flex-col items-center gap-5 mx-auto max-w-6xl mb-0 md:mb-10 ">
            {instructions.map((instruction, index) => (
                <div
                    key={index}
                    className={
                        index % 2 === 1
                            ? "w-full lg:ml-50"
                            : "w-full"
                    }
                >
                    <LearningBubble
                        className="max-w-sm mx-auto"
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