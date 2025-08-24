import * as React from "react";
import CTAButton from "@/features/home/components/CTAButton";
import LearningFeed from "@/features/home/components/LearningFeed";

interface HeroSectionProps {
  showRegister?: Boolean;
}

export default function HeroSection({ showRegister = false }: HeroSectionProps) {
  return (
    <section className="w-full flex gap-2 items-center justify-center flex-col">
      <div className="bg-white shadow-lg p-2 rounded-full text-center">
        MICROAPRENDIZAJE PERSONALIZADO EN WHATSAPP
      </div>
      <h1 className="text-center text-5xl max-w-lg mx-auto font-bold leading-tight">
        Aprende lo que importa, sin perder tiempo buscando.
      </h1>
      <p className="text-center max-w-lg text-base font-light">
        Recibe palabras y conceptos breves, con ejemplos claros y adaptados a tu estilo. Todo en mensajes cortos, sin apps nuevas y sin esfuerzo extra.
      </p>
      <CTAButton href="/register" text="Empieza ahora" className="mt-4" />
      <LearningFeed />
    </section>
  );
}
