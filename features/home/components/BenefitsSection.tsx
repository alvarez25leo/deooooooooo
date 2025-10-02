import * as React from "react";

import HeadlineRise from "@/components/animations/HeadlineRise";

export default function BenefitsSection() {
  const benefits = [
    {
      title: "100% Personalizado",
      description:
        "La IA aprende tu nivel, intereses y objetivos. Cada lección es única para ti, no contenido genérico.",
      icon: "🧠",
      gradient: "from-purple-500 to-primary",
    },
    {
      title: "Mensajes Naturales",
      description:
        "Conversaciones reales, no ejercicios robóticos. Aprende como realmente hablarías en la vida real.",
      icon: "💬",
      gradient: "from-purple-500 to-primary",
    },
    {
      title: "Micro-Lecciones Diarias",
      description:
        "3-5 minutos al día. Suficiente para progresar, tan corto que siempre tendrás tiempo.",
      icon: "⚡",
      gradient: "from-purple-500 to-primary",
    },
    {
      title: "Repetición Inteligente",
      description:
        "El sistema detecta lo que olvidas y lo refuerza automáticamente. Aprendizaje científico sin esfuerzo",
      icon: "📱",
      gradient: "from-purple-500 to-primary",
    },
  ];

  return (
    <section className="w-full flex flex-col justify-center gap-5 md:gap-20 mx-auto max-w-6xl my-30 md:my-40">
      <div className="flex items-end gap-10 md:gap-30 flex-col md:flex-row">
        <div className="text-5xl flex-1">
          <HeadlineRise from="left">
            <span className="font-bold">Aprende sin presión,</span>
            <span className="font-extralight">
              solo mensajes breves y claros
            </span>
          </HeadlineRise>
        </div>
        <div className="font-semibold text-xl flex-1">
          <HeadlineRise from="right">
            <div className="md:pl-30 text-justify">
              Vocaria está hecho para personas curiosas que quieren aprender
              todos los días de manera práctica, sin apps nuevas y sin perder
              tiempo.
            </div>
          </HeadlineRise>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {benefits.map((benefit, idx) => {
          const IconComponent = benefit.icon;
          return (
            <div key={idx} className="flex flex-1 flex-row md:flex-col gap-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-4 border border-gray-200 dark:border-gray-700 w-full h-full auto-rows-fr">
              {/* Icono con gradiente */}
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${benefit.gradient} p-3 shadow-md ring-4 ring-white/40`}> 
                {IconComponent && (
                  <span className="w-full h-full text-white flex items-center justify-center text-2xl">
                    {IconComponent}
                  </span>
                )}
              </div>
              {/* Contenido */}
              <HeadlineRise from="up">
              <div className="flex flex-1 flex-col gap-4">
                <div className="font-bold text-xl">{benefit.title}</div>
                <div className={`h-1 w-12 bg-gradient-to-r ${benefit.gradient} rounded-full`}></div>
                <p className="text-sm text-justify text-gray-700">{benefit.description}</p>
              </div>
              </HeadlineRise>
            </div>
          );
        })}
      </div>
    </section>
  );
}
