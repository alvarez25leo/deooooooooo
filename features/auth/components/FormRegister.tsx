"use client";

import * as React from "react";
import { useEffect } from "react";
import { Button } from "@heroui/button";
import { useFormik } from "formik";
import * as Yup from "yup";

import StepIdentity from "./steppers/StepIdentity";
import StepInterests from "./steppers/StepInterests";
import StepCommunication from "./steppers/StepCommunication";
import StepFrequency from "./steppers/StepFrequency";
import StepConfirmation from "./steppers/StepConfirmation";
import StepIdentityError from "./steppers/StepRegisterError";

import ArrowRightIcon from "@/common/icons/arrows/ArrowRightIcon";
import ArrowLeftIcon from "@/common/icons/arrows/ArrowLeftIcon";
import { getTopics } from "@/features/auth/services/get-topics";
import { TopicsResponse } from "@/features/auth/interfaces/topics";
import { RegisterUserResponse } from "@/features/auth/interfaces/RegisterUser";
import { registerUser } from "@/features/auth/services/register-user";
import { registerSubscription } from "@/features/auth/services/register-subscription";
import {
  RegisterFormDefaults,
  registerFormInitialValues,
} from "@/features/auth/interfaces/RegisterForm";
import Loading from "@/components/loadings/loading";

const validationSchema = Yup.object({
  fullName: Yup.string()
    .trim()
    .min(3, "Ingresa tu nombre completo")
    .matches(
      /^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/,
      "El nombre no debe contener caracteres especiales ni números",
    )
    .required("El nombre es obligatorio"),
  email: Yup.string()
    .trim()
    .email("Ingresa un correo electrónico válido")
    .required("El correo electrónico es obligatorio"),
  phone: Yup.string()
    .trim()
    .matches(
      /^9\d{8}$/,
      "El número de celular debe tener 9 dígitos y empezar con 9",
    )
    .required("El número de celular es obligatorio"),
  interests: Yup.array()
    .min(1, "Selecciona al menos un interés")
    .required("Selecciona al menos un interés"),
  communication: Yup.string()
    .trim()
    .required("Selecciona un estilo de comunicación"),
  frequency: Yup.string().trim().required("Selecciona una frecuencia"),
});

const STEP_FIELDS: Record<number, (keyof RegisterFormDefaults)[]> = {
  0: ["fullName", "email", "phone"],
  1: ["interests"],
  2: ["communication"],
  3: ["frequency"],
  4: [],
};

export default function FormRegister({ origin }: { origin?: string }) {
  const [step, setStep] = React.useState(0);
  const [topics, setTopics] = React.useState<TopicsResponse>([]);
  const [formInitialValues, setFormInitialValues] =
    React.useState<RegisterFormDefaults>(registerFormInitialValues);
  const [userId, setUserId] = React.useState<string | undefined>(undefined);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [errorPhone, setErrorPhone] = React.useState<boolean>(false);
  const [errorEmail, setErrorEmail] = React.useState<boolean>(false);
  const [errorApi, setErrorApi] = React.useState<boolean>(false);

  const formik = useFormik<RegisterFormDefaults>({
    initialValues: formInitialValues,
    validationSchema,
    onSubmit: () => {},
    validateOnBlur: true,
    validateOnChange: false,
    enableReinitialize: true,
  });

  const firstName = formik.values.fullName.split(" ")[0] || "";
  const firstNameCapitalized =
    firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();

  const handleRegisterStep1 = async () => {
    if (userId && !isStepDirty(0)) {
      setStep(1);
      resetErrors();

      return;
    }
    const { fullName, email, phone } = formik.values;

    try {
      const response: RegisterUserResponse = await registerUser({
        name: fullName,
        email,
        phone_number: phone,
        dial_code: "+51",
        job: "",
        language: "es",
        channel: "web",
      });

      if (response && (response["user_id"] || response["user_uuid"])) {
        updateInitialValuesFromApi(response);
        setUserId(response["user_id"] ?? response["user_uuid"]);
        if (response["missing_fields"]) {
          shouldRedirectStepByMissingFields(response["missing_fields"]);
        } else {
          setStep(1);
          resetErrors();
        }
      }
    } catch (err: any) {
      const errDetail = err?.response?.data?.detail;

      if (errDetail) {
        setErrorPhone(!!errDetail.phone_exists);
        setErrorEmail(!!errDetail.email_exists);
      } else {
        setErrorApi(true);
      }
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      const topics = await getTopics(userId || "");

      setTopics(topics);
    };

    fetchData();
  }, [userId]);

  function renderStep() {
    switch (step) {
      case 0:
        return (
          <StepIdentity
            errorApi={errorApi}
            errorEmail={errorEmail}
            errorPhone={errorPhone}
            formik={formik}
            origin={origin}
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
          />
        );
      case 2:
        return (
          <StepCommunication
            errorApi={errorApi}
            formik={formik}
            origin={origin}
            username={firstNameCapitalized}
          />
        );
      case 3:
        return (
          <StepFrequency
            errorApi={errorApi}
            formik={formik}
            origin={origin}
            username={firstNameCapitalized}
          />
        );
      case 4:
        return (
          <StepConfirmation origin={origin} username={firstNameCapitalized} />
        );
      default:
        return null;
    }
  }

  const updateInitialValuesFromApi = (apiResponse: any) => {
    if (!apiResponse?.filled_fields) return;
    const filled = apiResponse.filled_fields;
    const updatedValues: RegisterFormDefaults = {
      ...formik.values,
      ...(filled.communication_style && {
        communication: filled.communication_style,
      }),
      ...(Array.isArray(filled.user_subscription_topics) && {
        interests: filled.user_subscription_topics.map(String),
      }),
      ...(filled.frequency && { frequency: filled.frequency }),
      ...(apiResponse.new_topic_id && {
        new_topic_id: apiResponse.new_topic_id,
      }),
    };

    setFormInitialValues(updatedValues);
    formik.setValues(updatedValues);
  };

  const handleRegisterSubscriptionStep = async (step: number) => {
    let success = true;
    let response: any = null;
    let payload: any = {
      user_id: userId,
      topic_ids: null,
      frequency: null,
      response_detail: null,
      explanation_type: null,
      communication_style: null,
      language: "es",
      new_topic: null,
    };

    if (step === 1) {
      payload.topic_ids = formik.values.interests
        .map(Number)
        .filter((id) => id !== null && !isNaN(id));

      payload.new_topic =
        payload.topic_ids.length > 0 ? null : formik.values.new_topic;
    }
    if (step === 2) {
      payload.communication_style = formik.values.communication;
    }
    if (step === 3) {
      payload.frequency = formik.values.frequency;
    }
    try {
      response = await registerSubscription(payload);
      resetErrors();
    } catch (err) {
      success = false;
      setErrorApi(true);
    }
    if (success) {
      if (step === 1) {
        const topics = await getTopics(userId || "");

        setTopics(topics);
        // formik.setFieldValue("interests", response.topic_ids.map(String));
        setFormInitialValues({
          ...formik.values,
          interests: response.topic_ids.map(String),
        });
      }
      setStep((s) => s + 1);
    }
  };

  function shouldRedirectStepByMissingFields(missingFields: string[]) {
    if (missingFields && Array.isArray(missingFields)) {
      if (missingFields.includes("user_subscription_topics")) {
        setStep(1);
      } else if (missingFields.includes("communication_style")) {
        setStep(2);
      } else if (missingFields.includes("frequency")) {
        setStep(3);
      } else {
        setStep(4);
      }
      resetErrors();
    }
  }

  const validateAndNext = async (e: React.FormEvent) => {
    e.preventDefault();
    const fields = STEP_FIELDS[step] ?? [];

    formik.setTouched(
      fields.reduce(
        (acc, f) => ({ ...acc, [f]: true }),
        {} as Record<string, boolean>,
      ),
      true,
    );
    const errors = await formik.validateForm();
    const hasErrors = fields.some((f) => !!errors[f]);

    if (!hasErrors && step < 4) {
      if (step === 0) {
        setLoading(true);
        await handleRegisterStep1();
        setLoading(false);
      }
      if (step > 0 && step < 4) {
        if (isStepDirty(step)) {
          setLoading(true);
          await handleRegisterSubscriptionStep(step);
          // setFormInitialValues(formik.values);
          setLoading(false);
        } else {
          setStep((s) => s + 1);
        }
      }
    }
  };

  const handlePrev = (e: React.FormEvent) => {
    e.preventDefault();
    if (step > 0) setStep((s) => s - 1);
    resetErrors();
  };

  function isStepDirty(step: number): boolean {
    const fields = STEP_FIELDS[step] ?? [];

    return fields.some(
      (field) => formik.values[field] !== formik.initialValues[field],
    );
  }

  const resetErrors = () => {
    if (errorPhone || errorEmail || errorApi) {
      setErrorPhone(false);
      setErrorEmail(false);
      setErrorApi(false);
    }
  };

  const handleAddNewTopic = (value: string) => {
    const newTopic = { name: value, topic_id: value, sub_topics: [] };

    setTopics((prev) => [...prev, newTopic]);
    formik.setFieldValue("new_topic", value);
    formik.setFieldValue("interests", [value]);
  };

  return (
    <form
      className="flex w-full flex-col gap-10"
      onSubmit={formik.handleSubmit}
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
                onClick={(e) => {
                  validateAndNext(e);
                }}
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
                  variant={origin === "footer" ? undefined : undefined}
                  onClick={(e) => {
                    handlePrev(e);
                  }}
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
                  onClick={(e) => {
                    validateAndNext(e);
                  }}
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
