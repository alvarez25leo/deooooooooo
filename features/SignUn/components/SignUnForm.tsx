"use client";

import * as React from "react";
import { Button } from "@heroui/button";

import { useRegisterWizard } from "@/features/auth/hooks/useRegisterWizard";

import StepIdentityMore from "@/features/auth/components/steppers/StepIdentityMore";
import StepInterests from "@/features/auth/components/steppers/StepInterests"; 
import StepCommunication from "@/features/auth/components/steppers/StepCommunication"; 
import StepFrequency from "@/features/auth/components/steppers/StepFrequency"; 
import StepConfirmation from "@/features/auth/components/steppers/StepConfirmation"; 
import StepIdentityError from "@/features/auth/components/steppers/StepRegisterError";

import Loading from "@/components/loadings/loading";
import ArrowRightIcon from "@/common/icons/arrows/ArrowRightIcon";
import ArrowLeftIcon from "@/common/icons/arrows/ArrowLeftIcon";

type Props = { origin?: string };

export default function FormRegister({ origin }: Props) {
  const {
    step,
    loading,
    topics,
    errorApi,
    errorEmail,
    errorPhone,
    formik,
    firstNameCapitalized,
    validateAndNext,
    handlePrev,
    handleAddNewTopic,
  } = useRegisterWizard({ origin, forcePsw: true });

  const renderStep = React.useCallback(() => {
    switch (step) {
      case 0:
        return (
          <StepIdentityMore
            errorApi={errorApi}
            errorEmail={errorEmail}
            errorPhone={errorPhone}
            formik={formik}
          />
        );
      case 1:
        return (
          <StepInterests
            errorApi={errorApi}
            formik={formik}
            topics={topics}
            username={firstNameCapitalized}
            onAddNewTopic={handleAddNewTopic}
            classBaseCheckbox="!h-10 !text-sm"
          />
        );
      case 2:
        return (
          <StepCommunication
            errorApi={errorApi}
            formik={formik}
            origin={origin}
            username={firstNameCapitalized}
            classBaseCheckbox="!h-10 !text-sm"
          />
        );
      case 3:
        return (
          <StepFrequency
            errorApi={errorApi}
            formik={formik}
            origin={origin}
            username={firstNameCapitalized}
            classBaseCheckbox="!h-10 !text-sm"
          />
        );
      case 4:
        return <StepConfirmation origin={origin} username={firstNameCapitalized} />;
      default:
        return null;
    }
  }, [
    step,
    errorApi,
    errorEmail,
    errorPhone,
    formik,
    origin,
    topics,
    firstNameCapitalized,
    handleAddNewTopic,
  ]);

  return (
    <form className="flex w-full flex-col gap-10" onSubmit={(e) => e.preventDefault()}>
      <div className="w-full">{renderStep()}</div>

      {step !== 4 && (
          <div className="w-full flex">
            {step < 4 && (
              <Button
                className="w-full font-semibold bg-dark text-white"
                color="primary"
                isLoading={loading}
                radius="full"
                type="button"
                onClick={validateAndNext}
              >
                <span>Continuar</span>
                <ArrowRightIcon fill="currentColor" />
              </Button>
            )}
          </div>
      )}
    </form>
  );
}