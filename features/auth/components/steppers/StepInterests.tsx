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
  onAddNewTopic?: (value: string) => void;
}

export default function StepInterests({
  username,
  origin,
  formik,
  topics = [],
  errorApi,
  onAddNewTopic,
}: StepInterestsProps) {
  // const [localTopics, setLocalTopics] = useState(topics);

  // useEffect(() => {
  //   setLocalTopics(topics);
  // }, [topics]);

  return (
    <>
      <StepperHeader
        description="Elige los temas que más te interesen, así Vocaria ajustará el contenido a ti."
        descriptionClassName={origin === "footer" ? "text-white" : ""}
        showStepDots={origin === "footer" ? false : true}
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
        />
      </div>
    </>
  );
}
