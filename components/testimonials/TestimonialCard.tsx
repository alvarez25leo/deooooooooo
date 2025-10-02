"use client";

import * as React from "react";
import { Avatar } from "@heroui/avatar";
import { motion, useReducedMotion } from "framer-motion";
import  CheckIconCustom  from "@/common/icons/check/CheckIconCustom";

export interface TestimonialCardProps {
  className?: string;
  name: string;
  avatar: string;
  testimonial: string;
  role?: string;
  rating?: number;
  delay?: number;
}

export default function TestimonialCard({
  className,
  name,
  avatar,
  testimonial,
  role,
  delay = 0,
}: TestimonialCardProps) {
  const prefersReducedMotion = useReducedMotion();

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      }
    }
  };

  const hoverVariants = {
    hover: {
      y: -2,
      scale: 1.01,
      transition: {
        duration: 0.3,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      }
    }
  };

  const CardComponent = prefersReducedMotion ? "div" : motion.div;
  const cardProps = prefersReducedMotion 
    ? {} 
    : {
        initial: "hidden",
        whileInView: "visible",
        whileHover: "hover",
        variants: { ...cardVariants, ...hoverVariants },
        viewport: { once: true, amount: 0.3 }
      };

  return (
    <CardComponent {...cardProps}>
      <div
        className={[
          "bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-4 border border-gray-200 dark:border-gray-700",
          className || "",
        ].join(" ")}
      >
        {/* Header with Avatar and Check */}
        <div className="flex items-center gap-3 mb-4">
          <Avatar
            className="bg-transparent"
            name={name}
            radius="full"
            size="lg"
            src={avatar}
          />
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p className="text-sm font-semibold text-gray-900 dark:text-white leading-none">
                {name}
              </p>
            </div>
            {role && (
              <p className="text-xs font-normal text-purple-600 mt-1">
                {role}
              </p>
            )}
          </div>
          <div className="rounded-full bg-gradient-to-r from-purple-500 to-primary p-1">
            <CheckIconCustom className="w-4 h-4 text-white" />
          </div>

        </div>

        {/* Testimonial Text */}
        <p className="text-customGray dark:text-gray-300 text-sm leading-relaxed font-normal text-center">
          &quot;{testimonial}&quot;
        </p>
      </div>
    </CardComponent>
  );
}