"use client";

import * as React from "react";
import {Card, CardBody } from "@heroui/card";
import { Avatar } from '@heroui/avatar';

type LogoProps = { className?: string; fill?: string };

// Logo por defecto (círculo rosa + marca simple)
function DefaultLogo({className, fill = "white"}: LogoProps) {
  return (
    <div className={["inline-flex items-center justify-center rounded-full bg-pink-500", className].join(" ")}>
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        {/* Marca minimal (puedes reemplazar por tu SVG real) */}
        <path d="M7 4h4v6H7V4zm6 0h4v10a4 4 0 0 1-4 4H9v-4h4a2 2 0 0 0 2-2V4z" fill={fill}/>
      </svg>
    </div>
  );
}

export type LearningBubbleProps = {
  className?: string;
  title: string;
  avatar: string;
  text: string;
  logoPosition?: "left" | "right";
  Logo?: React.ComponentType<LogoProps>;
  logoAriaLabel?: string;
};

export default function LearningBubble({
  className,
  title,
  avatar,
  text,
  logoPosition = "right",
  Logo = DefaultLogo,
  logoAriaLabel = "logo"
}: LearningBubbleProps) {
  const LogoEl = (
    <Logo
      className="size-10 shrink-0 shadow-sm"
      fill="white"
    />
  );

  const flexDirection = logoPosition === "right" ? "flex-row-reverse" : "flex-row";
  const textAlign = logoPosition === "right" ? "text-right" : "text-left";

  return (
    <Card
      shadow="sm"
      radius="lg"
      className={["w-full backdrop-blur bg-white/90 ring-1 ring-black/5", className || ""].join(" ")}
    >
      <CardBody className="p-4 w-full">
        <div className={`flex items-start gap-3 ${flexDirection}`}>
          <div>
            <Avatar
              src={avatar}
              name={title}
              radius="full"
              size="lg"
              className="bg-transparent"
            />
          </div>

          <div className={`min-w-0 ${textAlign}`}>
            <p className="text-sm font-semibold leading-none">{title}</p>
            <p
              className="mt-1 text-sm font-normal text-[#555555]"
              dangerouslySetInnerHTML={{ __html: text }}
            />
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
