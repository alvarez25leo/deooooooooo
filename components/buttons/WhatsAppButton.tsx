import React from "react";
import { Button } from "@heroui/button";
import WhatsAppLogo from "@/common/svgs/logo/WhatsAppLogo";

interface WhatsAppButtonProps {
  children?: React.ReactNode;
  className?: string;
  handleClick: () => void;
}

export default function WhatsAppButton({ children, className, handleClick }: WhatsAppButtonProps) {
  return (
    <Button
      type="button"
      radius="full"
      color={"secondary"}
      onClick={handleClick}
      className={`bg-[#1DAB6133] text-[#555555] ring-1 ring-white h-14 w-full sm:w-auto hover:bg-[#1DAB6180] hover:text-white ${className || ""}`}
    >
      {children || "Empezar ahora"}
      <WhatsAppLogo />
    </Button>
  );
}
