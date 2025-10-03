"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

import TestimonialCard from "@/components/testimonials/TestimonialCard";
import HeadlineRise from "@/components/animations/HeadlineRise";

export default function TestimonialsSection() {
  const t = useTranslations("home.testimonials");
  const prefersReducedMotion = useReducedMotion();

  const testimonials = [
    {
      id: "1",
      name: t("items.carlos1.name"),
      avatar: "/users/user1.webp",
      role: t("items.carlos1.role"),
      testimonial: t("items.carlos1.testimonial"),
      rating: 5,
    },
    {
      id: "2",
      name: t("items.carlos2.name"),
      avatar: "/users/user2.webp",
      role: t("items.carlos2.role"),
      testimonial: t("items.carlos2.testimonial"),
      rating: 5,
    },
    {
      id: "3",
      name: t("items.ana.name"),
      avatar: "/users/user3.webp",
      role: t("items.ana.role"),
      testimonial: t("items.ana.testimonial"),
      rating: 5,
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const badgeVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      y: -10,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    },
  };

  const BadgeComponent = prefersReducedMotion ? "div" : motion.div;
  const ContainerComponent = prefersReducedMotion ? "div" : motion.div;

  const badgeProps = prefersReducedMotion
    ? {}
    : {
        initial: "hidden",
        whileInView: "visible",
        variants: badgeVariants,
        viewport: { once: true, amount: 0.3 },
      };

  const containerProps = prefersReducedMotion
    ? {}
    : {
        initial: "hidden",
        whileInView: "visible",
        variants: containerVariants,
        viewport: { once: true, amount: 0.2 },
      };

  return (
    <section className="w-full flex flex-col items-center gap-12 mx-auto max-w-6xl my-30 md:my-40 px-4 md:px-0">
      {/* Header Section - Now on top */}
      <div className="w-full">
        <BadgeComponent {...badgeProps}>
          <div className="bg-primary text-base text-[#2D0A2D] px-4 py-2 rounded-full inline-flex gap-2 mb-6">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                clipRule="evenodd"
              />
            </svg>
            <span className="font-semibold">{t("badge")}</span>
          </div>
        </BadgeComponent>

        <HeadlineRise from="up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="font-bold">{t("title")}</span>
            <span className="font-extralight">{t("subtitle")}</span>
          </h2>
        </HeadlineRise>

        <HeadlineRise from="up">
          <p className="text-lg font-normal text-gray-600 leading-relaxed">
            {t("description")}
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
