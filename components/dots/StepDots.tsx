"use client";

import * as React from "react";

type Props = {
  /** Total de pasos */
  total: number;
  /** Paso actual (1-based). Ej: si envías 3, pinta 1..3 */
  current: number;
  /** Color de los steps activos */
  colorActive: string;
  /** Color por defecto */
  colorDefault: string;
  /** Tamaño del punto en px (opcional) */
  size?: number;
  /** Separación entre puntos en px (opcional) */
  gap?: number;
  className?: string;
};

export default function StepDots({
  total,
  current,
  colorActive,
  colorDefault,
  size = 1.4,
  gap = 10,
  className
}: Props) {
  const now = Math.max(0, Math.min(current, total));

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={now}
      className={["inline-flex items-center", className || ""].join(" ")}
      style={{ columnGap: gap }}
    >
      {Array.from({ length: total }).map((_, i) => {
        const step = i + 1;
        const isActive = step <= now;

        const activeStyle: React.CSSProperties = {
          background: colorActive,
          boxShadow: `4px 4px 4px 0px #0000000D`,
        };

        const inactiveStyle: React.CSSProperties = {
          background: colorDefault,
          boxShadow: `4px 4px 4px 0px #0000000D`,
          border: `1px solid ${colorDefault}`,
          opacity: 0.6
        };

        return (
          <span
            key={step}
            aria-label={`Paso ${step} de ${total}${isActive ? " (completado)" : ""}`}
            className="relative inline-block rounded-full transition-transform duration-300 will-change-transform"
            style={{
                width: `${size}rem`,
                height: `${size}rem`,
              ...(isActive ? activeStyle : inactiveStyle)
            }}
          />
        );
      })}
    </div>
  );
}