"use client";

import * as React from "react";
import { Button } from "@heroui/button";
import StepIdentity from "./steppers/StepIdentity";
import StepInterests from "./steppers/StepInterests";
import StepCommunication from "./steppers/StepCommunication";
import StepFrequency from "./steppers/StepFrequency";
import StepConfirmation from "./steppers/StepConfirmation";
import ArrowRightIcon from "@/common/icons/arrows/ArrowRightIcon";
import ArrowLeftIcon from "@/common/icons/arrows/ArrowLeftIcon";

export default function FormRegister({ origin }: { origin?: string }) {
  const [step, setStep] = React.useState(0);
  const [formData, setFormData] = React.useState({
    fullName: "",
    interests: "",
    communication: "",
    frequency: "",
  });

  function handleChange(field: keyof typeof formData, value: string) {
    setFormData(f => ({ ...f, [field]: value }));
  }

  function renderStep() {
    switch (step) {
      case 0:
        return <StepIdentity value={formData.fullName} onChange={v => handleChange("fullName", v)} origin={origin} />;
      case 1:
        return <StepInterests value={formData.interests} onChange={v => handleChange("interests", v)} username={"consuelo"} origin={origin} />;
      case 2:
        return <StepCommunication value={formData.communication} onChange={v => handleChange("communication", v)} username={"consuelo"} origin={origin} />;
      case 3:
        return <StepFrequency value={formData.frequency} onChange={v => handleChange("frequency", v)} username={"consuelo"} origin={origin} />;
      case 4:
        return <StepConfirmation origin={origin} username="consuelo" />;
      default:
        return null;
    }
  }

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 4) setStep(s => s + 1);
  };

  const handlePrev = (e: React.FormEvent) => {
    e.preventDefault();
    if (step > 0) setStep(s => s - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Formulario enviado");
    setStep(4);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full flex flex-col gap-10"
    >
      <div className="w-full">{renderStep()}</div>
      <div className="flex flex-col sm:flex-row justify-end gap-2 sm:gap-6">
        {step === 0 && (
          <Button
            color="primary"
            radius="full"
            className="w-full sm:w-auto"
            onClick={(e) => handleNext(e)}
          >
              <span className="font-medium">Continuar</span>
              <ArrowRightIcon />
          </Button>
        )}
        {step > 0 && step < 4 && (
          <>
            <Button
              variant={origin === "footer" ? undefined : "flat"}
              radius="full"
              color={origin === "footer" ? "secondary" : undefined}
              onClick={(e) => handlePrev(e)}
              className={origin === "footer"
                ? "w-full sm:w-auto ring-1 ring-white/30"
                : "w-full sm:w-auto bg-white/40 ring-1 ring-white"}
            >
              <ArrowLeftIcon />
              <span >Regresar</span>
            </Button>
            <Button
              color="primary"
              type={step === 3 ? "submit" : "button"}
              radius="full"
              className="w-full sm:w-auto"
              onClick={step === 3 ? undefined : (e) => handleNext(e)}
            >
              <span className="font-medium">Continuar</span>
              <ArrowRightIcon />
            </Button>
          </>
        )}
      </div>
    </form>
  );
}