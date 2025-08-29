import HeadlineRise from "@/components/animations/HeadlineRise";
import * as React from "react";

export default function BenefitsSection() {
    const benefits = [
        {
            title: 'Aprendizaje Personalizado',
            description:'Recibe palabras y conceptos adaptados a tu edad, intereses y nivel de dificultad.',
        },
        {
            title: 'Conversaciones Naturales',
            description: 'Interactúa como en un chat real: pregunta, responde y aclara dudas en segundos.',
        },
        {
            title: 'Siempre en WhatsApp',
            description: 'Aprende sin salir de tu app de mensajería favorita. Simple, rápido y sin distracciones.',
        },
    ];

    return (
        <section className="w-full flex flex-col justify-center gap-5 md:gap-20 mx-auto max-w-6xl my-30 md:my-40">
            <div className="flex items-end gap-10 md:gap-30 flex-col md:flex-row">
                <div className="text-5xl flex-1">
                    <HeadlineRise from="left">
                        <span className="font-bold">Aprende sin presión,</span> 
                        <span className="font-extralight">solo mensajes breves y claros</span>
                    </HeadlineRise>
                </div>
                <div className="font-semibold text-xl flex-1">
                    <HeadlineRise from="right">
                    <div className="md:pl-30 text-justify">
                        Vocaria está hecho para personas curiosas que quieren aprender todos los días de manera práctica, sin apps nuevas y sin perder tiempo.
                    </div>
                    </HeadlineRise>
                </div>
            </div>
            <div className="flex flex-col md:flex-row gap-5 md:gap-20">
                {benefits.map((benefit, idx) => (
                    <HeadlineRise from="up" key={idx}>
                    <div key={idx} className="flex flex-1 flex-col gap-1">
                        <div className="font-bold text-lg">
                            {benefit.title}
                        </div>
                        <p className="text-base text-justify">{benefit.description}</p>
                    </div>
                    </HeadlineRise>
                ))}
            </div>
        </section>
    );
}