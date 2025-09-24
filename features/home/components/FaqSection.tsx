import * as React from "react";
import HeadlineRise from "@/components/animations/HeadlineRise";
import AccordionComponent from "@/components/accordion/Accordion";
import DialogIcon from "@/common/icons/dialog/DialogIcon";

export default function FaqSection() {
    const faqs = [
        {
            id: "1",
            title: " ¿Qué es Vocaria?",
            content: "Vocaria es una plataforma digital que ofrece explicar brevemente el servicio principal de Vocaria, por ejemplo: “soluciones de comunicación empresarial basadas en voz e inteligencia artificial”."
        },
        {
            id: "2",
            title: "¿Necesito registrarme para usar Vocaria?",
            content: "Si, es necesario crear una cuenta para acceder a todas las funcionalidades."
        },
        {
            id: "3",
            title: "¿Puedo usar Vocaria desde cualquier dispositivo?",
            content: "Sí, puedes acceder a Vocaria desde cualquier dispositivo con conexión a Internet."
        },
        {
            id: "4",
            title: "¿Puedo cancelar mi cuenta?",
            content: "Puedes cancelar tu cuenta en cualquier momento desde la configuración de tu perfil."
        },

    ];

    return (
        <section className="w-full flex flex-col items-center md:flex-row gap-10 md:gap-10 mx-auto max-w-6xl my-30 md:my-40 wrap">
            <div className="text-5xl flex-1">
                <div className="bg-primary text-base text-[#2D0A2D] px-4 py-2 rounded-full inline-flex gap-2 mb-4">
                    <DialogIcon />
                    <span className="font-semibold">Preguntas Frecuentes</span>
                </div>
                <p className="font-bold mb-1">Resuelve tus dudas</p>
                <p className="font-bold mb-4">Preguntas Frecuentes</p>
                <p className="text-lg">Aprende sin salir de tu app de mensajería favorita. Vocaria te permite consumir y gestionar contenidos directamente desde WhatsApp: simple, rápido y sin distracciones. Todo en un solo lugar, con la seguridad y soporte que necesitas.</p>
            </div>
            <div className="w-full flex flex-1 flex-col md:flex-row gap-5 md:gap-20 mx-auto">
                <section className="w-full md:px-0 lg:px-10">
                    <AccordionComponent items={faqs}/>
                </section>

            </div>
        </section>
    );
}