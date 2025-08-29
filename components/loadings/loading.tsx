import { Spinner } from "@heroui/spinner";
import React from "react";

type SpinnerSize = "sm" | "md" | "lg";
type SpinnerColor = "primary" | "default" | "secondary" | "success" | "warning" | "danger" | "current" | "white";

type LoadingProps = React.ComponentProps<typeof Spinner> & {
  size?: SpinnerSize;
  color?: SpinnerColor;
  className?: string;
  circle1?: string;
  circle2?: string;
  base?: string;
};

const Loading: React.FC<LoadingProps> = ({
  size = "md",
  color = "primary",
  className = "",
  circle1 = "",
  circle2 = "",
  base = "",
  ...rest
}) => {
  return (
    <Spinner
      size={size}
      color={color}
      className={className}
      classNames={{
        circle1: circle1,
        circle2: circle2,
        base: base,
      }}
      {...rest}
    />
  );
};

export default Loading;
