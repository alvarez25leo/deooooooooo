import StepperHeader from "./StepperHeader";
import { frequencyItems } from "../../enums/frequency";
import CheckboxGroupComponent from "@/components/checkbox/CheckboGroup";
import StepRegisterError from "./StepRegisterError";


interface StepFrequencyProps {
  username?: string;
  origin?: string;
  formik?: any;
  errorApi?: boolean;
}

export default function StepFrequency({ username, origin, formik, errorApi }: StepFrequencyProps) {
  return (
    <>
      <StepperHeader
        title={`${username}, ¿Cada cuánto quieres recibir tus aprendizajes?`}
        description="Elige la frecuencia con la que deseas recibir tus aprendizajes."
        titleClassName={origin === "footer" ? "text-white" : ""}
        descriptionClassName={origin === "footer" ? "text-white" : ""}
        showStepDots={origin === "footer" ? false : true}
        stepDotTotal={4}
        stepDotCurrent={4}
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
          items={frequencyItems}
          keyField="id"
          nameField="name"
          onChange={(v) => formik.setFieldValue("frequency", v)}
          selectionMode="single"
          CustomCheckboxVariant={origin === "footer" ? "secondary" : "primary"}
          defaultSelected={[formik.values.frequency]}
        />
      </div>
    </>
  );
}