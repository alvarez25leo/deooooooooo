"use client";

import { motion, useReducedMotion, easeInOut } from "framer-motion";
import * as React from "react";

type Props = {
  className?: string;
  baseFill?: string;
  animated?: boolean;
};

export default function FooterBackground({
  className,
  baseFill = "#1E1E1E",
  animated = true
}: Props) {
  const prefersReduced = useReducedMotion();
  const enable = animated && !prefersReduced;

  const float = (dx: number, dy: number, duration: number) =>
    enable
      ? {
          animate: {
            x: [0, dx, 0, -dx, 0],
            y: [0, -dy, 0, dy, 0],
            opacity: [1, 0.9, 1, 0.9, 1],
            scale: [1, 1.03, 1, 1.03, 1]
          },
          transition: {
            duration,
            repeat: Infinity,
            ease: easeInOut,
            times: [0, 0.25, 0.5, 0.75, 1]
          }
        }
      : { animate: {}, transition: {} };

  const boxStyle: React.CSSProperties = {
    transformBox: "fill-box",
    transformOrigin: "50% 50%",
    willChange: "transform, opacity"
  };

  return (
    <div
      aria-hidden
      className={[
        "pointer-events-none absolute inset-0 -z-10 h-full w-full",
        className || ""
      ].join(" ")}
    >
      <svg
        width="1920"
        height="1416"
        viewBox="0 0 1920 1416"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <g clipPath="url(#clip0_24_389)">
          <rect width="1920" height="1416" fill={baseFill} />

          <motion.g filter="url(#filter0_f_24_389)" style={boxStyle} {...float(80, 160, 3)}>
            <path d="M2588 -190.937C2588 129.958 1555.9 982 1235.36 982C914.814 982 807 340.145 807 19.2494C807 -301.646 1218.89 -534 1539.43 -534C1859.97 -534 2588 -511.833 2588 -190.937Z" fill="url(#paint0_linear_24_389)" fillOpacity="0.3" />
          </motion.g>

          <motion.g filter="url(#filter1_f_24_389)" style={boxStyle} {...float(70, 150, 3.5)}>
            <path d="M1531 368.355C1531 606.275 766.052 1238 528.48 1238C290.907 1238 211 762.113 211 524.193C211 286.273 516.273 114 753.845 114C991.418 114 1531 130.436 1531 368.355Z" fill="url(#paint1_linear_24_389)" fillOpacity="0.2" />
          </motion.g>
        </g>
        <defs>
          <filter id="filter0_f_24_389" x="507" y="-834" width="2381" height="2116" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="150" result="effect1_foregroundBlur_24_389" />
          </filter>
          <filter id="filter1_f_24_389" x="-89" y="-186" width="1920" height="1724" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="150" result="effect1_foregroundBlur_24_389" />
          </filter>
          <linearGradient id="paint0_linear_24_389" x1="1697.5" y1="-534" x2="1697.5" y2="982" gradientUnits="userSpaceOnUse">
            <stop stopColor="#007BFC" />
            <stop offset="1" stopColor="#EFDCEF" />
          </linearGradient>
          <linearGradient id="paint1_linear_24_389" x1="871" y1="114" x2="871" y2="1238" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FD88FF" />
            <stop offset="1" stopColor="#EFDCEF" />
          </linearGradient>
          <clipPath id="clip0_24_389">
            <rect width="1920" height="1416" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}