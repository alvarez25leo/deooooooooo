import React from "react";

export interface CheckIconProps {
  fill?: string;
}

export const CheckIcon = ({ fill = "currentColor" }: CheckIconProps) => {
  return (
    <svg
      fill="none"
      height="24"
      viewBox="0 0 24 24"
      width="24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7 12.9L10.1429 16.5L12.1071 14.25M18 7.5L14.0714 12"
        stroke={fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
};
