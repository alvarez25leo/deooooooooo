"use client";

import * as React from "react";
import {motion, useReducedMotion, easeInOut} from "framer-motion";


type Direction = "up" | "down" | "left" | "right";

type Props = {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  from?: Direction;
};

export default function HeadlineRise({
  children,
  className,
  speed = 0.55,
  from = "up",
}: Props) {
  const reduce = useReducedMotion();
  if (reduce) return <h1 className={className}>{children}</h1>;

  const duration = clamp(speed, 0.25, 1.0);
  const stagger = clamp(duration * 0.09, 0.02, 0.12);

  const OFFSET = "0.85em";
  const initial =
    from === "down"  ? { y:  OFFSET } :
    from === "left"  ? { x: `-${OFFSET}` } :
    from === "right" ? { x:  OFFSET } :
                       { y: `-${OFFSET}` }; // up

  const container = { hidden: {}, show: { transition: { staggerChildren: stagger } } };
  const word = {
    hidden: { ...initial, opacity: 0, scale: 0.985 },
    show:   { x: 0, y: 0, opacity: 1, scale: 1, transition: { duration, ease: easeInOut } },
  };

  let k = 0;

  const wrapWords = (node: React.ReactNode): React.ReactNode[] => {
    if (node == null || typeof node === "boolean") return [];

    if (typeof node === "string" || typeof node === "number") {
      const parts = String(node).split(/\s+/).filter(Boolean);
      const out: React.ReactNode[] = [];
      parts.forEach((w, i) => {
        out.push(
          <motion.span key={`w-${k++}`} variants={word} style={{ display: "inline-block" }}>
            {w}
          </motion.span>
        );
        if (i < parts.length - 1) out.push(" ");
      });
      return out;
    }

    if (React.isValidElement(node)) {
      const kids = React.Children.toArray((node as any).props.children).flatMap(wrapWords);
      return [React.cloneElement(node as any, { key: `el-${k++}` }, kids)];
    }

    return [node];
  };

  const content = React.Children.toArray(children).flatMap(wrapWords);

  return (
    <h1 className={className}>
      <motion.span
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.6 }}
        style={{ display: "inline-block", willChange: "transform, opacity" }}
      >
        {content}
      </motion.span>
    </h1>
  );
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}
