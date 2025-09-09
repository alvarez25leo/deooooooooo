"use client";
import React from "react";
import AuthModal from "@/features/auth/components/modals/AuthModal";
import SignInForm from "@/features/SignIn/components/SignInForm";

interface SignInModalProps {
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export default function SignInModal({ isOpen, onOpenChange }: SignInModalProps) {
  return (
    <>
      <AuthModal
          isOpen={isOpen}
          onOpenChange={onOpenChange}
          firstRow={
          <>
              <h1 className="text-2xl md:text-3xl font-bold">Aprendizaje Personalizado</h1>
              <p className="text-base md:text-xl text-[#777777] mt-4">Impulsa tu aprendizaje con nuestra plataforma adaptativa.</p>
          </>
        }
      >
          <SignInForm />
      </AuthModal>
    </>
  );
}