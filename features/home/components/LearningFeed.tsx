"use client";

import * as React from "react";
import SineFloat from "@/components/animations/SineFloat";
import LearningBubble from "./LearningBubble";

export default function LearningFeed() {
    const AMPLITUDE = 14;
    const DURATION = 4.2;
    const learningSections = [
        [
        {
                userName: "Carlos Rodriguez",
                userAvatar: "/users/user1.webp",
                text: "¿Qué significa <i><b>churn rate</b></i> en ventas?",
                logoPosition: "left" as const
            },
            {
                userName: "Vocaria",
                userAvatar: "/users/vocaria.webp",
                text: "Es la tasa de clientes que dejan de usar tu servicio en un período. Medirla ayuda a identificar fuga de clientes.",
                logoPosition: "right" as const
            }
        ],
        [
            {
                userName: "Paul Cam",
                userAvatar: "/users/user2.webp",
                text: "¿Qué es un <i><b>benchmark</b></i>?",
                logoPosition: "left" as const
            },
        {
                userName: "Vocaria",
                userAvatar: "/users/vocaria.webp",
                text: "Aprendí Es comparar tu desempeño con el de empresas referentes de tu sector para encontrar mejoras. el ciclo de vida de los componentes.",
                logoPosition: "right" as const
            }
        ],
        [
            {
                userName: "Andrea De Las Casas",
                userAvatar: "/users/user3.webp",
                text: "Dame un ejemplo de <i><b>call to action</b></i>",
                logoPosition: "left" as const
            },
            {
                userName: "Vocaria",
                userAvatar: "/users/vocaria.webp",
                text: "Un CTA es una frase que invita a actuar. Ejemplo: “<i><b>Regístrate gratis hoy” o “Compra ahora y obtén 10% de descuento</b></i>.",
                logoPosition: "right" as const,
            }
        ]
    ];

    return (
        <section className="w-full flex justify-center gap-5 mx-auto max-w-6xl overflow-visible">
        {learningSections.map((section, index) => (
            <SineFloat
            key={index}
            inverted={index === 1}
            amplitude={AMPLITUDE}
            duration={DURATION}
            orientation="vertical"
            className={`${index === 1 ? "mt-10" : ""} ${index === 1 ? "" : "hidden md:flex"} flex flex-col gap-2`}
            >
            {section.map((bubble, bubbleIndex) => (
                <LearningBubble
                key={bubbleIndex}
                className="max-w-sm"
                title={bubble.userName}
                avatar={bubble.userAvatar}
                text={bubble.text}
                logoPosition={bubble.logoPosition}
                />
            ))}
            </SineFloat>
        ))}
        </section>
    );
}