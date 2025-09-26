import React from "react";

import StepDots from "@/components/dots/StepDots";

interface StepperHeaderProps {
  title: string;
  description: string;
  showStepDots?: boolean;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  stepDotTotal?: number;
  stepDotCurrent?: number;
}
export default function StepperHeader({
  title,
  description,
  showStepDots = false,
  className = "",
  titleClassName = "",
  descriptionClassName = "",
  stepDotTotal,
  stepDotCurrent,
}: StepperHeaderProps) {
  return (
    <div className={["mb-10 flex flex-row space-between", className].join(" ")}>
      <div className="w-full">
        <h2
          className={["text-2xl md:text-3xl font-bold", titleClassName].join(
            " ",
          )}
        >
          {title}
        </h2>
        <p
          className={[
            "text-base md:text-xl text-[#555555] mt-2",
            descriptionClassName,
          ].join(" ")}
        >
          {description}
        </p>
      </div>
      {showStepDots && (
        <div className="mb-2">
          <StepDots
            colorActive="#FD88FF"
            colorDefault="#9494944D"
            current={stepDotCurrent ?? 0}
            total={stepDotTotal ?? 0}
          />
        </div>
      )}
    </div>
  );
}
