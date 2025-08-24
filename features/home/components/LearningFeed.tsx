"use client";

import * as React from "react";
import LearningBubble from "./LearningBubble";



export default function LearningFeed() {
    const learningSections = [
    [
        {
            userName: "Carlos Rodriguez",
            userAvatar: "/users/user1.jpg",
            text: "¿Qué significa <i><b>churn rate</b></i> en ventas?",
            logoPosition: "left" as const
        },
        {
            userName: "Vocaria",
            userAvatar: "/users/vocaria.svg",
            text: "Es la tasa de clientes que dejan de usar tu servicio en un período. Medirla ayuda a identificar fuga de clientes.",
            logoPosition: "right" as const
        }
    ],
    [
        {
            userName: "Paul Cam",
            userAvatar: "/users/user2.jpg",
            text: "¿Qué es un <i><b>benchmark</b></i>?",
            logoPosition: "left" as const
        },
        {
            userName: "Vocaria",
            userAvatar: "/users/vocaria.svg",
            text: "Aprendí Es comparar tu desempeño con el de empresas referentes de tu sector para encontrar mejoras. el ciclo de vida de los componentes.",
            logoPosition: "right" as const
        }
    ],
    [
        {
            userName: "Andrea De Las Casas",
            userAvatar: "/users/user3.jpg",
            text: "Dame un ejemplo de <i><b>call to action</b></i>",
            logoPosition: "left" as const
        },
        {
            userName: "Vocaria",
            userAvatar: "/users/vocaria.svg",
            text: "Un CTA es una frase que invita a actuar. Ejemplo: “<i><b>Regístrate gratis hoy” o “Compra ahora y obtén 10% de descuento</b></i>.",
            logoPosition: "right" as const
        }
    ]
    ];

  return (
    <section className="w-full flex justify-center gap-5 mx-auto max-w-6xl">

                {learningSections.map((section, index) => (
                    <div
                      key={index}
                      className={`flex gap-2 flex-col${index === 1 ? ' mt-10' : ''} ${index === 1 ? '' : 'hidden md:flex'}`}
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
                    </div>
                ))}
    </section>
  );
}