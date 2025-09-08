import StepperHeader from "./StepperHeader";
import CheckboxGroupComponent from "@/components/checkbox/CheckboGroup";
import StepRegisterError from "./StepRegisterError";
import { TopicsResponse } from "../../interfaces/topics";

interface StepInterestsProps {
    username?: string;
    origin?: string;
    formik?: any;
    topics?: TopicsResponse | [];
    errorApi?: boolean;
}

export default function StepInterests({ username, origin, formik, topics = [], errorApi }: StepInterestsProps) {

  return (
    <>
      <StepperHeader
        title={`${username}, ¿Qué te gustaría aprender con nosotros?`}
        description="Elige los temas que más te interesen, así Vocaria ajustará el contenido a ti."
        titleClassName={origin === "footer" ? "text-white" : ""}
        descriptionClassName={origin === "footer" ? "text-white" : ""}
        showStepDots={origin === "footer" ? false : true}
        stepDotTotal={4}
        stepDotCurrent={2}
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
          items={topics}
          keyField="topic_id"
          nameField="name"
          onChange={(v) => formik.setFieldValue("interests", v)}
          selectionMode="multiple"
          defaultSelected={formik.values.interests}
          CustomCheckboxVariant={origin === "footer" ? "secondary" : "primary"}
        />
      </div>
    </>
  );
}