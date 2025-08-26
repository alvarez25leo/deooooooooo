"use client";

import * as React from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";

type Orientation = "vertical" | "horizontal";

type SineFloatProps = {
  children: React.ReactNode;
  className?: string;
  inverted?: boolean;          // invierte la fase (π)
  amplitude?: number;          // px (default 14)
  duration?: number;           // s por ciclo (default 3.2)
  orientation?: Orientation;   // "vertical" (default) | "horizontal"
};

export default function SineFloat({
  children,
  className,
  inverted = false,
  amplitude = 14,
  duration = 3.2,
  orientation = "vertical",
}: SineFloatProps) {
  const prefersReduced = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  // margen interno para que no arranque en el borde del viewport
  const inView = useInView(ref, { margin: "-10% 0px -10% 0px", amount: 0.2 });

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useAnimationFrame((t) => {
    if (prefersReduced || !inView) {
      x.set(0);
      y.set(0);
      return;
    }
    // ω = 2π / T ; fase π si invertido
    const omega = (2 * Math.PI) / (duration * 1000); // ms -> s
    const phase = inverted ? Math.PI : 0;
    const val = Math.sin(t * omega + phase) * amplitude;

    if (orientation === "horizontal") {
      x.set(val);
      y.set(0);
    } else {
      y.set(val);
      x.set(0);
    }
  });

  return (
    <motion.div ref={ref} className={className} style={{ x, y, willChange: "transform" }}>
      {children}
    </motion.div>
  );
}
