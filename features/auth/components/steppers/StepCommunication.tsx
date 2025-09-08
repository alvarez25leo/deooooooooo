import StepperHeader from "@/features/auth/components/steppers/StepperHeader";
import CheckboxGroupComponent from "@/components/checkbox/CheckboGroup";
import { communicationStyleItems } from "@/features/auth/enums/communication-style";
import StepRegisterError from "./StepRegisterError";

interface StepCommunicationProps {
  formik: any;
  username?: string;
  origin?: string;
  errorApi?: boolean;
}

export default function StepCommunication({ formik, username, origin, errorApi }: StepCommunicationProps) {
  return (
    <>
      <StepperHeader
        title={`${username}, ¿Cómo prefieres que te hable tu bot?`}
        description="Elige el tono de comunicación que más encaje contigo."
        titleClassName={origin === "footer" ? "text-white" : ""}
        descriptionClassName={origin === "footer" ? "text-white" : ""}
        showStepDots={origin === "footer" ? false : true}
        stepDotTotal={4}
        stepDotCurrent={3}
      />
      <div className="flex flex-col gap-2">
        {origin === "footer" && (
          <StepRegisterError
            formik={formik}
            errorApi={errorApi}
            origin={origin}
          />
        )}
        <CheckboxGroupComponent
          items={communicationStyleItems}
          keyField="id"
          nameField="name"
          onChange={(v) => formik.setFieldValue("communication", v)}
          selectionMode="single"
          CustomCheckboxVariant={origin === "footer" ? "secondary" : "primary"}
          defaultSelected={[formik.values.communication]}
        />
      </div>
    </>
  );
}