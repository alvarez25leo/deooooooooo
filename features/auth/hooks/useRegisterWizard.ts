"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useFormik } from "formik";

import { getTopics } from "@/features/auth/services/get-topics";
import { registerUser } from "@/features/auth/services/register-user";
import { registerSubscription } from "@/features/auth/services/register-subscription";
import { createRegisterValidationSchema } from "@/features/auth/schemas/registerValidationSchema";

import type { TopicsResponse } from "@/features/auth/interfaces/topics";
import type { RegisterUserResponse } from "@/features/auth/interfaces/RegisterUser";
import type {
  RegisterFormDefaults,
} from "@/features/auth/interfaces/RegisterForm";
import { registerFormInitialValues } from "@/features/auth/interfaces/RegisterForm";

type Params = { origin?: string; forcePsw?: boolean };

const createStepFields = (forcePsw?: boolean): Record<number, (keyof RegisterFormDefaults)[]> => {
  const baseFields = {
    0: ["fullName", "email", "phone"] as (keyof RegisterFormDefaults)[],
    1: ["interests"] as (keyof RegisterFormDefaults)[],
    2: ["communication"] as (keyof RegisterFormDefaults)[],
    3: ["frequency"] as (keyof RegisterFormDefaults)[],
    4: [] as (keyof RegisterFormDefaults)[],
  };

  if (forcePsw) {
    return {
      0: ["fullName", "email", "phone", "password", "confirm_password"] as (keyof RegisterFormDefaults)[],
      1: ["interests"] as (keyof RegisterFormDefaults)[],
      2: ["communication"] as (keyof RegisterFormDefaults)[],
      3: ["frequency"] as (keyof RegisterFormDefaults)[],
      4: [] as (keyof RegisterFormDefaults)[],
    };
  }

  return baseFields;
};

const getFirstName = (fullName: string) => {
  const first = (fullName || "").split(" ")[0] ?? "";
  return first.charAt(0).toUpperCase() + first.slice(1).toLowerCase();
};

export function useRegisterWizard({ origin, forcePsw }: Params = {}) {
  // estado base
  const [step, setStep] = useState(0);
  const [topics, setTopics] = useState<TopicsResponse>([]);
  const [formInitialValues, setFormInitialValues] =
    useState<RegisterFormDefaults>(registerFormInitialValues);
  const [userId, setUserId] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState<boolean>(false);

  const [errorPhone, setErrorPhone] = useState<boolean>(false);
  const [errorEmail, setErrorEmail] = useState<boolean>(false);
  const [errorApi, setErrorApi] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // validation schema dinámico
  const validationSchema = useMemo(() => createRegisterValidationSchema(forcePsw), [forcePsw]);
  const stepFields = useMemo(() => createStepFields(forcePsw), [forcePsw]);

  // formik
  const formik = useFormik<RegisterFormDefaults>({
    initialValues: formInitialValues,
    validationSchema,
    onSubmit: () => {},
    validateOnBlur: true,
    validateOnChange: false,
    enableReinitialize: true,
  });

  // derivados
  const firstNameCapitalized = useMemo(
    () => getFirstName(formik.values.fullName),
    [formik.values.fullName],
  );

  const resetErrors = useCallback(() => {
    if (errorPhone || errorEmail || errorApi) {
      setErrorPhone(false);
      setErrorEmail(false);
      setErrorApi(false);
    }
  }, [errorPhone, errorEmail, errorApi]);

  const isStepDirty = useCallback(
    (s: number) => {
      const fields = stepFields[s] ?? [];
      return fields.some((f) => formik.values[f] !== formik.initialValues[f]);
    },
    [formik.initialValues, formik.values, stepFields],
  );

  const updateInitialValuesFromApi = useCallback(
    (apiResponse: any) => {
      if (!apiResponse?.filled_fields) return;

      const filled = apiResponse.filled_fields;
      const updatedValues: RegisterFormDefaults = {
        ...formik.values,
        ...(filled.communication_style && { communication: filled.communication_style }),
        ...(Array.isArray(filled.user_subscription_topics) && {
          interests: filled.user_subscription_topics.map(String),
        }),
        ...(filled.frequency && { frequency: filled.frequency }),
        ...(apiResponse.new_topic_id && { new_topic_id: apiResponse.new_topic_id }),
      };

      setFormInitialValues(updatedValues);
      formik.setValues(updatedValues);
    },
    [formik],
  );

  const shouldRedirectStepByMissingFields = useCallback((missingFields: string[]) => {
    if (!Array.isArray(missingFields)) return;

    if (missingFields.includes("user_subscription_topics")) setStep(1);
    else if (missingFields.includes("communication_style")) setStep(2);
    else if (missingFields.includes("frequency")) setStep(3);
    else setStep(4);

    resetErrors();
  }, [resetErrors]);

  const handleRegisterStep1 = useCallback(async () => {
    if (userId && !isStepDirty(0)) {
      setStep(1);
      resetErrors();
      return;
    }

    const { fullName, email, phone, password, confirm_password } = formik.values;

    // Crear payload base
    const payload: any = {
      name: fullName,
      email,
      phone_number: phone,
      dial_code: "+51",
      job: "",
      language: "es",
      channel: "web",
    };

    // Agregar campos de contraseña si forcePsw está activo
    if (forcePsw) {
      payload.password = password;
      payload.confirm_password = confirm_password;
    }

    try {
      const response: RegisterUserResponse = await registerUser(payload);

      if (response && (response["user_id"] || response["user_uuid"])) {
        updateInitialValuesFromApi(response);
        setUserId(response["user_id"] ?? response["user_uuid"]);

        if (response["missing_fields"]) {
          shouldRedirectStepByMissingFields(response["missing_fields"] as string[]);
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
        setError(errDetail.message || null);
      } else {
        setErrorApi(true);
      }
    }
  }, [
    formik.values,
    isStepDirty,
    resetErrors,
    shouldRedirectStepByMissingFields,
    updateInitialValuesFromApi,
    userId,
    forcePsw,
  ]);

  const handleRegisterSubscriptionStep = useCallback(
    async (s: number) => {
      let success = true;
      let response: any = null;

      const payload: any = {
        user_id: userId,
        topic_ids: null,
        frequency: null,
        response_detail: null,
        explanation_type: null,
        communication_style: null,
        language: "es",
        new_topic: null,
      };

      if (s === 1) {
        payload.topic_ids = formik.values.interests
          .map(Number)
          .filter((id) => id !== null && !isNaN(id));
        payload.new_topic = payload.topic_ids.length > 0 ? null : formik.values.new_topic;
      }
      if (s === 2) payload.communication_style = formik.values.communication;
      if (s === 3) payload.frequency = formik.values.frequency;

      try {
        response = await registerSubscription(payload);
        resetErrors();
      } catch (err: any) {
          const errDetail = err?.response?.data?.detail?.message;
          if (errDetail) {
              setError(errDetail);
          }else{
            setErrorApi(true);
          }
          success = false;
      }

      if (success) {
        if (s === 1) {
          const t = await getTopics(userId || "");
          setTopics(t);
          setFormInitialValues({
            ...formik.values,
            interests: response.topic_ids.map(String),
          });
        }
        setStep((prev) => prev + 1);
      }
    },
    [formik.values, resetErrors, userId],
  );

  const validateAndNext = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const fields = stepFields[step] ?? [];

      formik.setTouched(
        fields.reduce(
          (acc: Record<string, boolean>, f: keyof RegisterFormDefaults) => ({ ...acc, [f]: true }),
          {} as Record<string, boolean>,
        ),
        true,
      );

      const errors = await formik.validateForm();
      const hasErrors = fields.some((f: keyof RegisterFormDefaults) => !!(errors as any)[f]);

      if (!hasErrors && step < 4) {
        if (step === 0) {
          setLoading(true);
          await handleRegisterStep1();
          setLoading(false);
        } else if (step > 0 && step < 4) {
          if (isStepDirty(step)) {
            setLoading(true);
            await handleRegisterSubscriptionStep(step);
            setLoading(false);
          } else {
            setStep((s) => s + 1);
          }
        }
      }
    },
    [formik, handleRegisterStep1, handleRegisterSubscriptionStep, isStepDirty, step],
  );

  const handlePrev = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (step > 0) setStep((s) => s - 1);
    resetErrors();
  }, [resetErrors, step]);

  const handleAddNewTopic = useCallback((value: string) => {
    const newTopic = { name: value, topic_id: value, sub_topics: [] };
    setTopics((prev) => [...prev, newTopic]);
    formik.setFieldValue("new_topic", value);
    formik.setFieldValue("interests", [value]);
  }, [formik]);

  // cargar topics cuando hay userId
  useEffect(() => {
    (async () => {
      const t = await getTopics(userId || "");
      setTopics(t);
    })();
  }, [userId]);

  return {
    step,
    loading,
    topics,
    errorPhone,
    errorEmail,
    errorApi,
    formik,
    firstNameCapitalized,
    validateAndNext,
    handlePrev,
    handleAddNewTopic,
    error,
    setError
  };
}