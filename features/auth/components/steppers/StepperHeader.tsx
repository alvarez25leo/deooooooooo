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
  stepDotCurrent
}: StepperHeaderProps) {
  return (
    <div
      className={["mb-15 flex flex-row space-between", className].join(" ")}>
      <div className="w-full">
        <h2 className={["text-2xl md:text-3xl font-bold", titleClassName].join(" ")}>{title}</h2>
        <p className={["text-base md:text-lg text-[#555555] mt-4", descriptionClassName].join(" ")}>{description}</p>
      </div>
      {showStepDots && (
        <div className="mb-2">
          <StepDots
            total={stepDotTotal ?? 0}
            current={stepDotCurrent ?? 0}
            colorActive="#FD88FF66"
            colorDefault="#ffffff"
          />
        </div>
      )}
    </div>
  );
}
