import React from "react";

export interface CheckIconProps {
  fill?: string;
}

export const CheckIcon = ({ fill = "currentColor" }: CheckIconProps) => {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7 12.9L10.1429 16.5L12.1071 14.25M18 7.5L14.0714 12"
        stroke={fill}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};