import StepperHeader from "@/features/auth/components/steppers/StepperHeader";
import CheckboxGroupComponent from "@/components/checkbox/CheckboGroup";
import { communicationStyleItems } from "@/features/auth/enums/communication-style";
import ErrorMessage from "@/components/errors/ErrorMessage";

interface StepCommunicationProps {
  formik: any;
  username?: string;
  origin?: string;
}

export default function StepCommunication({ formik, username, origin }: StepCommunicationProps) {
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
      <div className="flex flex-col justify-center align-center gap-4 md:gap-4">
        <CheckboxGroupComponent
          items={communicationStyleItems}
          keyField="id"
          nameField="name"
          onChange={(v) => formik.setFieldValue("communication", v)}
          selectionMode="single"
          CustomCheckboxVariant={origin === "footer" ? "secondary" : "primary"}
          defaultSelected={[formik.values.communication]}
        />
        {!!formik.errors.communication && formik.touched.communication && (
          <ErrorMessage message={formik.errors.communication} />
        )}
      </div>
    </>
  );
}