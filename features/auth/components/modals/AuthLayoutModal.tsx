"use client";
import React from "react";
import { Modal, ModalContent, ModalBody } from "@heroui/modal";
import SimpleHeroBackground from "@/components/background/SimpleHeroBackground";
import VocariaLogoShort from "@/common/svgs/logo/VocariaLogoShort";

interface AuthLayoutModalProps {
  firstRow: React.ReactNode;
  children?: React.ReactNode;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export default function AuthLayoutModal({
    firstRow,
    children,
    isOpen,
    onOpenChange
}: AuthLayoutModalProps) {
  return (
    <Modal
        isOpen={isOpen} 
        onOpenChange={onOpenChange} 
        radius="lg" 
        size="5xl" 
        hideCloseButton={true}
        classNames={{
            body: "p-0 relative",
        }}
      >
        <ModalContent className="m-4">
            <div className="h-full w-full absolute overflow-hidden">
                <SimpleHeroBackground />
            </div>
            <ModalBody>
                <div className="flex flex-row gap-2 w-full h-[90vh]">
                    <div className="flex-1 p-10 justify-center relative hidden md:block">
                        <div className="absolute top-10 left-10 h-20">
                            <VocariaLogoShort fill="#FFFFFF66" />
                        </div>
                        <div className="flex flex-col justify-center h-full">
                            {firstRow}
                        </div>
                    </div>
                    <div className="flex-1 flex justify-center items-center bg-white p-10">
                        {children}
                    </div>
                </div>
            </ModalBody>
        </ModalContent>
    </Modal>
  );
}