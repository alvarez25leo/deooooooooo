import { frequencyItems } from "../../enums/frequency";

import StepperHeader from "./StepperHeader";
import StepRegisterError from "./StepRegisterError";

import CheckboxGroupComponent from "@/components/checkbox/CheckboGroup";

interface StepFrequencyProps {
  username?: string;
  origin?: string;
  formik?: any;
  errorApi?: boolean;
  showStepDots?: boolean;
  classBaseCheckbox?: string;
  error?: string;
}

export default function StepFrequency({
  username,
  origin,
  formik,
  errorApi,
  showStepDots = false,
  classBaseCheckbox,
  error,
}: StepFrequencyProps) {
  return (
    <>
      <StepperHeader
        description="Elige la frecuencia con la que deseas recibir tus aprendizajes."
        descriptionClassName={origin === "footer" ? "text-white" : ""}
        showStepDots={showStepDots}
        stepDotCurrent={4}
        stepDotTotal={4}
        title={`${username}, ¿Cada cuánto quieres recibir tus aprendizajes?`}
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
          defaultSelected={[formik.values.frequency]}
          items={frequencyItems}
          keyField="id"
          nameField="name"
          selectionMode="single"
          onChange={(v) => formik.setFieldValue("frequency", v)}
          classBaseCheckbox={classBaseCheckbox}
        />
      </div>
    </>
  );
}
