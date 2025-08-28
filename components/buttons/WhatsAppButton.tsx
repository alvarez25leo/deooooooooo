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
      className={`bg-[#1DAB6196] font-semibold text-white h-14 px-10 w-full sm:w-auto shadow-[0px_8px_32px_-3px_#1DAB61BD,0px_2px_32px_6px_#1DAB6133] ${className || ""}`}
    >
      {children || "Descúbrelo en WhatsApp"}
      <WhatsAppLogo />
    </Button>
  );

}
