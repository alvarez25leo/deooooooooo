import { Spinner } from "@heroui/spinner";
import React from "react";

interface GeneralSpinnerProps {
  size?: number | string;
  color?: string;
  className?: string;
}

const GeneralSpinner: React.FC<GeneralSpinnerProps> = ({ size = 32, color = "currentColor", className = "" }) => {
  return <Spinner size={size} color={color} className={className} />;
};

export default GeneralSpinner;
