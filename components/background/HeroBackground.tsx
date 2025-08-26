"use client";

import {motion, useReducedMotion, easeInOut} from "framer-motion";
import * as React from "react";

type Props = {
  className?: string;
  baseFill?: string;
  animated?: boolean;
};

export default function HeroBackground({
  className,
  baseFill = "transparent",
  animated = true
}: Props) {
  const prefersReduced = useReducedMotion();
  // Detectar si es móvil
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
  const enable = animated && !prefersReduced && !isMobile;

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
      : {animate: {}, transition: {}};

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
        viewBox="0 0 1920 4360"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
      >
        <g clipPath="url(#clip0_1_102)">
          <rect width="1920" height="4360" fill={baseFill} />

          <motion.g filter="url(#filter0_f_1_102)" style={boxStyle} {...float(80, 160, 3)}>
            <path d="M1963 2339.78C1963 2524.78 1367.85 3016 1183.01 3016C998.17 3016 936 2645.96 936 2460.96C936 2275.96 1173.51 2142 1358.35 2142C1543.19 2142 1963 2154.78 1963 2339.78Z" fill="url(#paint0_linear_1_102)" fillOpacity="0.3"/>
          </motion.g>

          <motion.g filter="url(#filter1_f_1_102)" style={boxStyle} {...float(70, 150, 3.5)}>
            <path d="M317.274 1806.28C522.38 1790.06 1119.19 2407.31 1135.4 2612.39C1151.62 2817.47 746.821 2918.88 541.716 2935.1C336.611 2951.32 167.261 2699.55 151.045 2494.47C134.83 2289.39 112.169 1822.5 317.274 1806.28Z" fill="url(#paint1_linear_1_102)" fillOpacity="0.6"/>
          </motion.g>

          <motion.g filter="url(#filter2_f_1_102)" style={boxStyle} {...float(90, 180, 4)}>
            <path d="M866.12 3161.02C950.417 2973.34 1778.47 2746.38 1966.13 2830.67C2153.78 2914.95 2048.29 3318.71 1964 3506.39C1879.7 3694.08 1577.53 3721.67 1389.87 3637.39C1202.21 3553.1 781.823 3348.71 866.12 3161.02Z" fill="url(#paint2_linear_1_102)" fillOpacity="0.6"/>
          </motion.g>

          <motion.g filter="url(#filter3_f_1_102)" style={boxStyle} {...float(60, 120, 4.5)}>
            <path d="M2256.41 616.427C2151.47 783.229 1335.73 888.209 1168.92 783.263C1002.11 678.317 1155.9 309.381 1260.84 142.58C1365.78 -24.2222 1656.12 -10.1473 1822.93 94.7988C1989.74 199.745 2361.35 449.625 2256.41 616.427Z" fill="url(#paint3_linear_1_102)" fillOpacity="0.4"/>
          </motion.g>

          <motion.g filter="url(#filter4_f_1_102)" style={boxStyle} {...float(75, 140, 3)}>
            <path d="M2100.41 1849.43C1995.47 2016.23 1179.73 2121.21 1012.92 2016.26C846.107 1911.32 999.903 1542.38 1104.84 1375.58C1209.78 1208.78 1500.12 1222.85 1666.93 1327.8C1833.74 1432.74 2205.35 1682.62 2100.41 1849.43Z" fill="url(#paint4_linear_1_102)" fillOpacity="0.4"/>
          </motion.g>

          <motion.g filter="url(#filter5_f_1_102)" style={boxStyle} {...float(95, 190, 5)}>
            <path d="M1015.41 3945.43C910.471 4112.23 94.727 4217.21 -72.0832 4112.26C-238.893 4007.32 -85.0973 3638.38 19.8436 3471.58C124.784 3304.78 415.116 3318.85 581.926 3423.8C748.737 3528.74 1120.35 3778.62 1015.41 3945.43Z" fill="url(#paint5_linear_1_102)" fillOpacity="0.4"/>
          </motion.g>

          <motion.g filter="url(#filter6_f_1_102)" style={boxStyle} {...float(65, 120, 2.5)}>
            <path d="M851 608.782C851 793.783 255.847 1285 71.0088 1285C-113.83 1285 -176 914.96 -176 729.958C-176 544.956 61.5118 411 246.35 411C431.189 411 851 423.78 851 608.782Z" fill="url(#paint6_linear_1_102)" fillOpacity="0.3"/>
          </motion.g>

          <motion.g filter="url(#filter7_f_1_102)" style={boxStyle} {...float(85, 160, 3.5)}>
            <path d="M796.274 246.28C1001.38 230.062 1598.19 847.314 1614.4 1052.39C1630.62 1257.47 1225.82 1358.88 1020.72 1375.1C815.61 1391.32 646.261 1139.55 630.045 934.47C613.83 729.394 591.169 262.498 796.274 246.28Z" fill="url(#paint7_linear_1_102)" fillOpacity="0.6"/>
          </motion.g>
        </g>

        <defs>
          <filter id="filter0_f_1_102" x="636" y="1842" width="1627" height="1474" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="150" result="effect1_foregroundBlur_1_102"/>
          </filter>
          <filter id="filter1_f_1_102" x="-158.977" y="1505.97" width="1594.85" height="1729.88" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="150" result="effect1_foregroundBlur_1_102"/>
          </filter>
          <filter id="filter2_f_1_102" x="555.086" y="2512.56" width="1815.69" height="1470.14" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="150" result="effect1_foregroundBlur_1_102"/>
          </filter>
          <filter id="filter3_f_1_102" x="695.162" y="-383.611" width="1979.62" height="1608.91" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="200" result="effect1_foregroundBlur_1_102"/>
          </filter>
          <filter id="filter4_f_1_102" x="539.162" y="849.389" width="1979.62" height="1608.91" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="200" result="effect1_foregroundBlur_1_102"/>
          </filter>
          <filter id="filter5_f_1_102" x="-545.838" y="2945.39" width="1979.62" height="1608.91" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="200" result="effect1_foregroundBlur_1_102"/>
          </filter>
          <filter id="filter6_f_1_102" x="-476" y="111" width="1627" height="1474" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="150" result="effect1_foregroundBlur_1_102"/>
          </filter>
          <filter id="filter7_f_1_102" x="320.023" y="-54.0335" width="1594.85" height="1729.88" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="150" result="effect1_foregroundBlur_1_102"/>
          </filter>

          <linearGradient id="paint0_linear_1_102" x1="1449.5" y1="2142" x2="1449.5" y2="3016" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFA888"/><stop offset="1" stopColor="#EFDCEF"/>
          </linearGradient>
          <linearGradient id="paint1_linear_1_102" x1="143.049" y1="2393.34" x2="1112.02" y2="2316.72" gradientUnits="userSpaceOnUse">
            <stop stopColor="#88D1FF"/><stop offset="1" stopColor="#EFDCEF"/>
          </linearGradient>
          <linearGradient id="paint2_linear_1_102" x1="1297.33" y1="3595.82" x2="1695.57" y2="2709.15" gradientUnits="userSpaceOnUse">
            <stop stopColor="#88D1FF"/><stop offset="1" stopColor="#EFDCEF"/>
          </linearGradient>
          <linearGradient id="paint3_linear_1_102" x1="1905.19" y1="146.551" x2="1409.42" y2="934.57" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FD88FF"/><stop offset="1" stopColor="#EFDCEF"/>
          </linearGradient>
          <linearGradient id="paint4_linear_1_102" x1="1749.19" y1="1379.55" x2="1253.42" y2="2167.57" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FD88FF"/><stop offset="1" stopColor="#EFDCEF"/>
          </linearGradient>
          <linearGradient id="paint5_linear_1_102" x1="664.186" y1="3475.55" x2="168.416" y2="4263.57" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FD88FF"/><stop offset="1" stopColor="#EFDCEF"/>
          </linearGradient>
          <linearGradient id="paint6_linear_1_102" x1="337.5" y1="411" x2="337.5" y2="1285" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFA888"/><stop offset="1" stopColor="#EFDCEF"/>
          </linearGradient>
          <linearGradient id="paint7_linear_1_102" x1="622.049" y1="833.34" x2="1591.02" y2="756.722" gradientUnits="userSpaceOnUse">
            <stop stopColor="#88D1FF"/><stop offset="1" stopColor="#EFDCEF"/>
          </linearGradient>

          <clipPath id="clip0_1_102">
            <rect width="1920" height="4360" fill="white"/>
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}
