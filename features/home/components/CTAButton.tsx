"use client";

import { Button } from "@heroui/button";
import ArrowRightIcon from "@/common/icons/arrows/ArrowRightIcon";
import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface CTAButtonProps {
  onClick?: () => void;
  onPress?: () => void;
  text: string;
  className?: string;
  animate?: boolean;
}

export default function CTAButton({
  onClick,
  onPress,
  text,
  className,
  animate = false,
}: CTAButtonProps) {
  const prefersReduced = useReducedMotion();
  const enabled = animate && !prefersReduced;

  return (
    <motion.div
      className="inline-flex"
      initial={{ opacity: 0 }}
      animate={
        enabled
          ? { opacity: 1, scale: [1, 1.04, 1] }
          : { opacity: 1, scale: 1 }
      }
      transition={
        enabled
          ? { duration: 1.3, ease: "easeInOut", repeat: Infinity, repeatDelay: 1.8 }
          : { duration: 0.3 }
      }
      style={{ willChange: "transform" }}
    >
      <Button
        as="button"
        onClick={onClick}
        onPress={onPress}
        radius="full"
        variant="flat"
        className={`h-11 pl-1 pr-4 gap-2 bg-white text-black shadow-sm ring-1 ring-black/5 ${className || ""}`}
      >
        <span className="inline-flex size-8 items-center justify-center rounded-full bg-black text-white">
          <ArrowRightIcon/>
        </span>
        <span className="font-semibold">{text}</span>
      </Button>
    </motion.div>
  );
}
