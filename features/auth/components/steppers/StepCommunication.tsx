import StepRegisterError from "./StepRegisterError";

import StepperHeader from "@/features/auth/components/steppers/StepperHeader";
import CheckboxGroupComponent from "@/components/checkbox/CheckboGroup";
import { communicationStyleItems } from "@/features/auth/enums/communication-style";

interface StepCommunicationProps {
  formik: any;
  username?: string;
  origin?: string;
  errorApi?: boolean;
  showStepDots?: boolean;
  classBaseCheckbox?: string;
  error?: string;
}

export default function StepCommunication({
  formik,
  username,
  origin,
  errorApi,
  showStepDots = false,
  classBaseCheckbox,
  error,
}: StepCommunicationProps) {
  return (
    <>
      <StepperHeader
        description="Elige el tono de comunicación que más encaje contigo."
        descriptionClassName={origin === "footer" ? "text-white" : ""}
        showStepDots={showStepDots}
        stepDotCurrent={3}
        stepDotTotal={4}
        title={`${username}, ¿Cómo prefieres que te hable tu bot?`}
        titleClassName={origin === "footer" ? "text-white" : ""}
      />
      <div className="flex flex-col gap-2">
        {origin === "footer" && (
          <StepRegisterError
            errorApi={errorApi}
            formik={formik}
            origin={origin}
            message={error}
          />
        )}
        <CheckboxGroupComponent
          CustomCheckboxVariant={origin === "footer" ? "secondary" : "primary"}
          defaultSelected={[formik.values.communication]}
          items={communicationStyleItems}
          keyField="id"
          nameField="name"
          selectionMode="single"
          onChange={(v) => formik.setFieldValue("communication", v)}
          classBaseCheckbox={classBaseCheckbox}
        />
      </div>
    </>
  );
}
