import { useEffect } from "react";
import StepperHeader from "./StepperHeader";
import CheckboxGroupComponent from "@/components/checkbox/CheckboGroup";
import ErrorMessage from "@/components/errors/ErrorMessage";
import { TopicsResponse } from "../../interfaces/topics";
import { Topic } from "../../enums/topics";

interface StepInterestsProps {
    username?: string;
    origin?: string;
    formik?: any;
    topics?: TopicsResponse | [];
}

export default function StepInterests({ username, origin, formik, topics = [] }: StepInterestsProps) {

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
      <div className="flex flex-col  gap-4 md:gap-4">
        
        <CheckboxGroupComponent
          items={topics}
          keyField="topic_id"
          nameField="name"
          onChange={(v) => formik.setFieldValue("interests", v)}
          selectionMode="multiple"
          defaultSelected={formik.values.interests}
          CustomCheckboxVariant={origin === "footer" ? "secondary" : "primary"}
        />
          {!!formik.errors.interests && formik.touched.interests && (
            <ErrorMessage message={formik.errors.interests} />
          )}
      </div>
    </>
  );
}