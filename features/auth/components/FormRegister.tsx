"use client";

import * as React from "react";
import {useEffect} from "react";
import {Button} from "@heroui/button";
import StepIdentity from "./steppers/StepIdentity";
import StepInterests from "./steppers/StepInterests";
import StepCommunication from "./steppers/StepCommunication";
import StepFrequency from "./steppers/StepFrequency";
import StepConfirmation from "./steppers/StepConfirmation";
import ArrowRightIcon from "@/common/icons/arrows/ArrowRightIcon";
import ArrowLeftIcon from "@/common/icons/arrows/ArrowLeftIcon";

import {useFormik} from "formik";
import * as Yup from "yup";

type Values = {
  fullName: string;
  email: string;
  phone: string;
  interests: string[];
  communication: string;
  frequency: string;
};

const validationSchema = Yup.object({
  fullName: Yup.string().trim().min(3, "Ingresa tu nombre completo").required("El nombre es obligatorio"),
  email: Yup.string().trim().email("Ingresa un correo electrónico válido").required("El correo electrónico es obligatorio"),
  phone: Yup.string().trim().matches(/^9\d{8}$/, "El número de celular debe tener 9 dígitos y empezar con 9")
    .required("El número de celular es obligatorio"),
  interests: Yup.array().min(1, "Selecciona al menos un interés").required("Selecciona al menos un interés"),
  communication: Yup.string().trim().required("Selecciona un estilo de comunicación"),
  frequency: Yup.string().trim().required("Selecciona una frecuencia"),
});

const STEP_FIELDS: Record<number, (keyof Values)[]> = {
  0: ["fullName", "email", "phone"],
  1: ["interests"],
  2: ["communication"],
  3: ["frequency"],
  4: [],
};

export default function FormRegister({origin}: {origin?: string}) {
  const [step, setStep] = React.useState(0);

  const formik = useFormik<Values>({
    initialValues: {
      fullName: "",
      email: "",
      phone: "",
      interests: [],
      communication: "",
      frequency: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setStep(4);
    },
    validateOnBlur: true,
    validateOnChange: false,
  });

  const firstName = formik.values.fullName.split(" ")[0] || "";
  const firstNameCapitalized = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();

  useEffect(() => {
    console.log("Formik values:", formik.values);
  }, [formik.values]);

  function renderStep() {
    switch (step) {
      case 0:
        return (
          <StepIdentity
            formik={formik}
            origin={origin}
          />
        );
      case 1:
        return (
          <StepInterests
            username={firstNameCapitalized}
            origin={origin}
            formik={formik}
          />
        );
      case 2:
        return (
          <StepCommunication
            username={firstNameCapitalized}
            origin={origin}
            formik={formik}
          />
        );
      case 3:
        return (
          <StepFrequency
            formik={formik}
            username={firstNameCapitalized}
            origin={origin}
          />
        );
      case 4:
        return <StepConfirmation origin={origin} username={firstNameCapitalized} />;
      default:
        return null;
    }
  }

  const validateAndNext = async (e: React.FormEvent) => {
    e.preventDefault();
    const fields = STEP_FIELDS[step] ?? [];
    formik.setTouched(
      fields.reduce((acc, f) => ({ ...acc, [f]: true }), {} as Record<string, boolean>),
      true
    );
    const errors = await formik.validateForm();
    const hasErrors = fields.some((f) => !!errors[f]);
    if (!hasErrors && step < 4) setStep((s) => s + 1);
  };

  const handlePrev = (e: React.FormEvent) => {
    e.preventDefault();
    if (step > 0) setStep((s) => s - 1);
  };

  return (
    <form onSubmit={formik.handleSubmit} className="flex w-full flex-col gap-10">
      <div className="w-full">{renderStep()}</div>

      <div className="flex flex-col justify-end gap-4 sm:flex-row sm:gap-6">
        {step === 0 && (
          <Button
            color="primary"
            radius="full"
            className="w-full sm:w-auto"
            type="button"
            onClick={(e) => {validateAndNext(e)}}
          >
            <span className="font-medium">Continuar</span>
            <ArrowRightIcon />
          </Button>
        )}

        {step > 0 && step < 4 && (
          <>
            <Button
              type="button"
              variant={origin === "footer" ? undefined : "flat"}
              radius="full"
              color={origin === "footer" ? "secondary" : undefined}
              onClick={(e) => {handlePrev(e)}}
              className={
                origin === "footer"
                  ? "w-full sm:w-auto ring-1 ring-white/30"
                  : "w-full sm:w-auto bg-white/40 ring-1 ring-white"
              }
            >
              <ArrowLeftIcon />
              <span>Regresar</span>
            </Button>

            <Button
              color="primary"
              radius="full"
              className="w-full sm:w-auto"
              type={step === 3 ? "submit" : "button"}
              onClick={step === 3 ? undefined : (e) => {validateAndNext(e)}}
              isLoading={formik.isSubmitting}
            >
              <span className="font-medium">{step === 3 ? "Enviar" : "Continuar"}</span>
              <ArrowRightIcon />
            </Button>
          </>
        )}
      </div>
    </form>
  );
}