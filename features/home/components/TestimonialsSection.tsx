"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

import TestimonialCard from "@/components/testimonials/TestimonialCard";
import HeadlineRise from "@/components/animations/HeadlineRise";

export default function TestimonialsSection() {
  const prefersReducedMotion = useReducedMotion();

  const testimonials = [
    {
      id: "1",
      name: "Carlos González",
      avatar: "/users/user1.webp",
      role: "Emprendedor",
      testimonial: "Vocaria cambió mi forma de aprender. Ahora entiendo conceptos de marketing que antes me parecían imposibles, todo desde WhatsApp y en minutos.",
      rating: 5,
    },
    {
      id: "2", 
      name: "Carlos Rodríguez",
      avatar: "/users/user2.webp",
      role: "Estudiante de Negocios",
      testimonial: "Lo mejor es que puedo aprender mientras voy en el metro. Los conceptos llegan justo cuando los necesito y son súper claros.",
      rating: 5,
    },
    {
      id: "3",
      name: "Ana Martínez",
      avatar: "/users/user3.webp", 
      role: "Profesional en Ventas",
      testimonial: "Increíble cómo algo tan simple puede ser tan efectivo. Ahora manejo términos que antes no entendía y mi equipo lo nota.",
      rating: 5,
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      }
    }
  };

  const badgeVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
      y: -10
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      }
    }
  };

  const BadgeComponent = prefersReducedMotion ? "div" : motion.div;
  const ContainerComponent = prefersReducedMotion ? "div" : motion.div;
  
  const badgeProps = prefersReducedMotion 
    ? {} 
    : {
        initial: "hidden",
        whileInView: "visible",
        variants: badgeVariants,
        viewport: { once: true, amount: 0.3 }
      };

  const containerProps = prefersReducedMotion 
    ? {} 
    : {
        initial: "hidden",
        whileInView: "visible",
        variants: containerVariants,
        viewport: { once: true, amount: 0.2 }
      };

  return (
    <section className="w-full flex flex-col items-center gap-12 mx-auto max-w-6xl my-30 md:my-40 px-4 md:px-0">
      {/* Header Section - Now on top */}
      <div>
        <BadgeComponent {...badgeProps}>
          <div className="bg-primary text-base text-[#2D0A2D] px-4 py-2 rounded-full inline-flex gap-2 mb-6">
            <svg 
              className="w-5 h-5" 
              fill="currentColor" 
              viewBox="0 0 20 20"
            >
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
            <span className="font-semibold">Testimonios</span>
          </div>
        </BadgeComponent>
        
        <HeadlineRise from="up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="font-bold">Lo que dicen nuestros usuarios</span>
            <span className="font-extralight">
              , personas reales con resultados reales.
            </span>
          </h2>
        </HeadlineRise>
        
        <HeadlineRise from="up">
          <p className="text-lg font-normal text-gray-600 leading-relaxed">
            Miles de personas ya están aprendiendo de forma inteligente con Vocaria. 
            Descubre cómo está transformando su manera de adquirir conocimiento.
          </p>
        </HeadlineRise>
      </div>

      {/* Testimonials Grid - Now below the text */}
      <div className="w-full">
        <ContainerComponent {...containerProps}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={testimonial.id}
                avatar={testimonial.avatar}
                name={testimonial.name}
                role={testimonial.role}
                testimonial={testimonial.testimonial}
                rating={testimonial.rating}
                delay={index * 0.1}
                className="h-full"
              />
            ))}
          </div>
        </ContainerComponent>
      </div>
    </section>
  );
}