import React from "react";
import { Button } from "@heroui/button";

import WhatsAppLogo from "@/common/svgs/logo/WhatsAppLogo";

interface WhatsAppButtonProps {
  children?: React.ReactNode;
  className?: string;
  handleClick: () => void;
}

export default function WhatsAppButton({
  children,
  className,
  handleClick,
}: WhatsAppButtonProps) {
  return (
    <Button
      className={`bg-[#1DAB61] font-semibold text-white h-14 px-10 w-full sm:w-auto shadow-[0px_8px_32px_-3px_#1DAB6180] ${className || ""}`}
      color={"secondary"}
      radius="full"
      type="button"
      onClick={handleClick}
    >
      {children || "Descúbrelo en WhatsApp"}
      <WhatsAppLogo />
    </Button>
  );
}
