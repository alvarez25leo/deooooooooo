import StepperHeader from "./StepperHeader";
import { frequencyItems } from "../../enums/frequency";
import CheckboxGroupComponent from "@/components/checkbox/CheckboGroup";
import ErrorMessage from "@/components/errors/ErrorMessage";


interface StepFrequencyProps {
  username?: string;
  origin?: string;
  formik?: any;
}

export default function StepFrequency({ username, origin, formik }: StepFrequencyProps) {
  return (
    <>
      <StepperHeader
        title={`${username}, ¿Cada cuánto quieres recibir tus aprendizajes?`}
        description="Elige el tono de comunicación que más encaje contigo."
        titleClassName={origin === "footer" ? "text-white" : ""}
        descriptionClassName={origin === "footer" ? "text-white" : ""}
        showStepDots={origin === "footer" ? false : true}
        stepDotTotal={4}
        stepDotCurrent={4}
      />
      <div className="flex flex-col  gap-4 md:gap-4">
        <CheckboxGroupComponent
          items={frequencyItems}
          keyField="id"
          nameField="name"
          onChange={(v) => formik.setFieldValue("frequency", v)}
          selectionMode="single"
          CustomCheckboxVariant={origin === "footer" ? "secondary" : "primary"}
          defaultSelected={[formik.values.frequency]}
        />
          {!!formik.errors.frequency && formik.touched.frequency && (
            <ErrorMessage message={formik.errors.frequency} />
          )}
      </div>
    </>
  );
}