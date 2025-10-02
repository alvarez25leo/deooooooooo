"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

type Direction = "up" | "down" | "left" | "right";

interface Props {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  from?: Direction;
  as?: keyof JSX.IntrinsicElements;
}

const OFFSET = "0.85em";
const EASE = [0.25, 0.46, 0.45, 0.94] as const;
const DEFAULT_SPEED = 0.55;

export default function HeadlineRise({
  children,
  className,
  speed = DEFAULT_SPEED,
  from = "up",
  as: Component = "h1",
}: Props) {
  const prefersReducedMotion = useReducedMotion();

  // TODOS los hooks ANTES del early return
  const animationConfig = React.useMemo(() => {
    const duration = Math.min(1.0, Math.max(0.25, speed));
    const stagger = Math.min(0.12, Math.max(0.02, duration * 0.09));

    const initial =
      from === "down"
        ? { y: OFFSET }
        : from === "left"
          ? { x: `-${OFFSET}` }
          : from === "right"
            ? { x: OFFSET }
            : { y: `-${OFFSET}` };

    return { duration, stagger, initial };
  }, [speed, from]);

  const variants = React.useMemo(
    () => ({
      container: {
        hidden: {},
        show: {
          transition: {
            staggerChildren: animationConfig.stagger,
          },
        },
      },
      word: {
        hidden: {
          ...animationConfig.initial,
          opacity: 0,
          scale: 0.985,
        },
        show: {
          x: 0,
          y: 0,
          opacity: 1,
          scale: 1,
          transition: {
            duration: animationConfig.duration,
            ease: EASE,
          },
        },
      },
    }),
    [animationConfig],
  );

  const processedContent = React.useMemo(() => {
    let wordKey = 0;

    const wrapWords = (node: React.ReactNode): React.ReactNode[] => {
      if (!node || typeof node === "boolean") return [];

      if (typeof node === "string" || typeof node === "number") {
        return String(node)
          .split(/(\s+)/)
          .map((text) =>
            /^\s+$/.test(text) ? (
              " "
            ) : (
              <motion.span
                key={`word-${wordKey++}`}
                className="inline-block whitespace-pre-wrap"
                variants={variants.word}
              >
                {text}
              </motion.span>
            ),
          );
      }

      if (React.isValidElement(node)) {
        const children = React.Children.toArray(
          (node as any).props.children,
        ).flatMap(wrapWords);
        return [
          React.cloneElement(
            node as any,
            { key: `element-${wordKey++}` },
            children,
          ),
        ];
      }

      return [node];
    };

    const topLevel = React.Children.toArray(children);
    const content: React.ReactNode[] = [];

    topLevel.forEach((node, index) => {
      content.push(...wrapWords(node));
      if (index < topLevel.length - 1) content.push(" ");
    });

    return content;
  }, [children, variants.word]);

  const containerStyle = React.useMemo(
    () => ({
      display: "inline-block" as const,
      willChange: "transform, opacity" as const,
      whiteSpace: "pre-wrap" as const,
    }),
    [],
  );

  // Early return DESPUÉS de todos los hooks
  if (prefersReducedMotion) {
    return React.createElement(Component, { className }, children);
  }

  return React.createElement(
    Component,
    { className },
    <motion.span
      initial="hidden"
      whileInView="show"
      variants={variants.container}
      viewport={{ once: true, amount: 0.6 }}
      style={containerStyle}
    >
      {processedContent}
    </motion.span>,
  );
}
