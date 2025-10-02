"use client";

import * as React from "react";
import { Button } from "@heroui/button";

import { useRegisterWizard } from "../hooks/useRegisterWizard";

import StepIdentity from "./steppers/StepIdentity";
import StepInterests from "./steppers/StepInterests";
import StepCommunication from "./steppers/StepCommunication";
import StepFrequency from "./steppers/StepFrequency";
import StepConfirmation from "./steppers/StepConfirmation";
import StepIdentityError from "./steppers/StepRegisterError";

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
    error,
  } = useRegisterWizard({ origin });

  const renderStep = React.useCallback(() => {
    switch (step) {
      case 0:
        return (
          <StepIdentity
            errorApi={errorApi}
            errorEmail={errorEmail}
            errorPhone={errorPhone}
            formik={formik}
            origin={origin}
            error={error || undefined}
          />
        );
      case 1:
        return (
          <StepInterests
            errorApi={errorApi}
            formik={formik}
            origin={origin}
            topics={topics}
            username={firstNameCapitalized}
            onAddNewTopic={handleAddNewTopic}
            showStepDots={origin === "footer" ? false : true}
            error={error || undefined}
          />
        );
      case 2:
        return (
          <StepCommunication
            errorApi={errorApi}
            formik={formik}
            origin={origin}
            username={firstNameCapitalized}
            showStepDots={origin === "footer" ? false : true}
            error={error || undefined}
          />
        );
      case 3:
        return (
          <StepFrequency
            errorApi={errorApi}
            formik={formik}
            origin={origin}
            username={firstNameCapitalized}
            showStepDots={origin === "footer" ? false : true}
            error={error || undefined}
          />
        );
      case 4:
        return (
          <StepConfirmation origin={origin} username={firstNameCapitalized} />
        );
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
    <form
      className="flex w-full flex-col gap-10"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="w-full">{renderStep()}</div>

      {step !== 4 && (
        <div className="flex flex-col md:flex-row justify-between align-center gap-4">
          {loading && (
            <Loading
              circle1="text-white opacity-100"
              className="bg-dark/5 p-3 rounded-xl max-w-18 mx-auto"
              variant="simple"
            />
          )}

          {origin !== "footer" && !loading && (
            <div className="flex-1">
              <StepIdentityError
                errorApi={errorApi}
                errorEmail={errorEmail}
                errorPhone={errorPhone}
                formik={formik}
                origin={origin}
              />
            </div>
          )}

          <div className="flex flex-col justify-end gap-4 sm:flex-row sm:gap-6 flex-1 items-center">
            {step === 0 && (
              <Button
                className={
                  origin === "footer"
                    ? "w-full sm:w-auto font-semibold text-dark"
                    : "w-full sm:w-auto font-semibold bg-dark text-white"
                }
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

            {step > 0 && step < 4 && (
              <>
                <Button
                  className={
                    origin === "footer"
                      ? "w-full sm:w-auto font-semibold text-primary border-2 border-primary"
                      : "w-full sm:w-auto font-semibold bg-[#97979775]"
                  }
                  color={origin === "footer" ? "secondary" : undefined}
                  radius="full"
                  type="button"
                  onClick={handlePrev}
                >
                  <ArrowLeftIcon />
                  <span>Regresar</span>
                </Button>

                <Button
                  className={
                    origin === "footer"
                      ? "w-full sm:w-auto font-semibold text-dark"
                      : "w-full sm:w-auto font-semibold bg-dark text-white"
                  }
                  color="primary"
                  isLoading={loading}
                  radius="full"
                  type="button"
                  onClick={validateAndNext}
                >
                  <span>Continuar</span>
                  <ArrowRightIcon fill="currentColor" />
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </form>
  );
}
