import { TopicsResponse } from "../../interfaces/topics";

import StepperHeader from "./StepperHeader";
import StepRegisterError from "./StepRegisterError";

import CheckboxGroupComponent from "@/components/checkbox/CheckboGroup";

interface StepInterestsProps {
  username?: string;
  origin?: string;
  formik?: any;
  topics?: TopicsResponse | [];
  errorApi?: boolean;
  showStepDots?: boolean;
  onAddNewTopic?: (value: string) => void;
  classBaseCheckbox?: string;
  error?: string;
}

export default function StepInterests({
  username,
  origin,
  formik,
  topics = [],
  errorApi,
  showStepDots = false,
  onAddNewTopic,
  classBaseCheckbox,
  error,
}: StepInterestsProps) {

  return (
    <>
      <StepperHeader
        description="Elige los temas que más te interesen, así Vocaria ajustará el contenido a ti."
        descriptionClassName={origin === "footer" ? "text-white" : ""}
        showStepDots={showStepDots}
        stepDotCurrent={2}
        stepDotTotal={4}
        title={`${username}, ¿Qué te gustaría aprender con nosotros?`}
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
          allowAddNew={
            formik.values.new_topic === "" && !formik.values.new_topic_id
          }
          defaultSelected={formik.values.interests[0]}
          items={topics}
          keyField="topic_id"
          nameField="name"
          selectionMode="single"
          onAddNewTopic={onAddNewTopic}
          onChange={(v) => formik.setFieldValue("interests", [v])}
          classBaseCheckbox={classBaseCheckbox}
        />
      </div>
    </>
  );
}
