"use client";

import * as React from "react";
import {Card, CardBody } from "@heroui/card";
import { Avatar } from '@heroui/avatar';

type LogoProps = { className?: string; fill?: string };

export type LearningBubbleProps = {
  className?: string;
  title: string;
  avatar: string;
  text: string;
  logoPosition?: "left" | "right";
  Logo?: React.ComponentType<LogoProps>;
};

export default function LearningBubble({
  className,
  title,
  avatar,
  text,
  logoPosition = "right",
}: LearningBubbleProps) {

  const flexDirection = logoPosition === "right" ? "flex-row-reverse" : "flex-row";
  const textAlign = logoPosition === "right" ? "text-right" : "text-left";

  return (
    <Card
      shadow="sm"
      radius="lg"
      className={["w-full backdrop-blur-xl bg-white shadow-[0px_8px_32px_0px_#23272F1F]", className || ""].join(" ")}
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
