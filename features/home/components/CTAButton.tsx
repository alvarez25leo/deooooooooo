import Link from "next/link";
import { Button } from "@heroui/button";
import ArrowRightIcon from "@/common/icons/arrows/ArrowRightIcon";
import * as React from "react";

interface CTAButtonProps {
  href: string;
  text: string;
  className?: string;
}

export default function CTAButton({ href, text, className }: CTAButtonProps) {
  return (
    <Button
      as={Link as any}
      href={href}
      radius="full"
      variant="flat"
      className={`h-11 pl-1 pr-4 gap-2 bg-white text-black shadow-sm ring-1 ring-black/5 ${className || ""}`}
    >
      <span className="inline-flex size-8 items-center justify-center rounded-full bg-black text-white">
        <ArrowRightIcon/>
      </span>
      <span className="font-medium">{text}</span>
    </Button>
  );
}
