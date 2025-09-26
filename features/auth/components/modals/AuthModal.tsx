"use client";
import React from "react";
import { useState, useEffect } from "react";

import AuthLayoutModal from "@/features/auth/components/modals/AuthLayoutModal";
import SignInForm from "@/features/SignIn/components/SignInForm";
import ResetPasswordForm from "@/features/ResetPassword/components/ChangePasswordForm";
import SignUnForm from "@/features/SignUn/components/SignUnForm";
import ForgotPasswordForm from "@/features/ResetPassword/components/ForgotPasswordForm";
import { AuthStep } from "@/features/auth/enums/authStep";

interface AuthModalProps {
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  authStep?: AuthStep;
  tokenReset?: string;
}

export default function AuthModal({
  isOpen,
  onOpenChange,
  authStep,
}: AuthModalProps) {
  const [activeView, setActiveView] = useState<AuthStep>(AuthStep.SignIn);

  const handleChangeStep = (step: AuthStep) => {
    setActiveView(step);
  };

  let ActiveComponent;

  switch (activeView) {
    case AuthStep.SignUp:
      ActiveComponent = <SignUnForm />;
      break;
    case AuthStep.ResetPasswordForm:
      ActiveComponent = <ResetPasswordForm onChangeStep={handleChangeStep} />;
      break;
    case AuthStep.ForgotPassword:
      ActiveComponent = <ForgotPasswordForm onChangeStep={handleChangeStep} />;
      break;
    case AuthStep.SignIn:
    default:
      ActiveComponent = (
        <SignInForm
          onChangeStep={handleChangeStep}
          onOpenChange={onOpenChange}
        />
      );
      break;
  }

  useEffect(() => {
    if (isOpen) {
      setActiveView(authStep ?? AuthStep.SignIn);
    }
  }, [isOpen]);

  return (
    <AuthLayoutModal
      firstRow={
        <>
          <h1 className="text-2xl md:text-3xl font-bold">
            Aprendizaje Personalizado
          </h1>
          <p className="text-base md:text-xl text-[#777777] mt-4">
            Impulsa tu aprendizaje con nuestra plataforma adaptativa.
          </p>
        </>
      }
      isOpen={isOpen}
      onOpenChange={onOpenChange}
    >
      {ActiveComponent}
    </AuthLayoutModal>
  );
}
