import { useEffect } from "react";
import StepperHeader from "./StepperHeader";
import CheckboxGroupComponent from "@/components/checkbox/CheckboGroup";
import ErrorMessage from "@/components/errors/ErrorMessage";
import {getTopics} from "@/features/auth/services/topics";
import { getTopics1 } from "../../services/get-topics";

interface StepInterestsProps {
    username?: string;
    origin?: string;
    formik?: any;
}

export default function StepInterests({ username, origin, formik }: StepInterestsProps) {
  // useEffect(() => {
  //   const fetchData = async () => {
  //     const topics = await getTopics();
  //     // const topics1 = await getTopics1();
  //     console.log("topics ->", topics);
  //     // console.log("topics1 ->", topics1);
  //   };
  //   fetchData();
  // }, []);
  return (
    <>
      <StepperHeader
        title={`${username}, ¿Qué te gustaría aprender con nosotros?`}
        description="Elige los temas que más te interesen, así Vocaria ajustará el contenido a ti."
        showStepDots={origin === "footer" ? false : true}
        titleClassName={origin === "footer" ? "text-white" : ""}
        descriptionClassName={origin === "footer" ? "text-white" : ""}
      />
      <div className="flex flex-col  gap-4 md:gap-4">
        
        <CheckboxGroupComponent
          items={[
            {id: "wifi", name: "Wifi"},
            {id: "tv", name: "TV"},
            {id: "kitchen", name: "Kitchen"},
          ]}
          keyField="id"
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