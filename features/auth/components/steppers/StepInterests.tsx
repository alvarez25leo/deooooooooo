import StepperHeader from "./StepperHeader";
import CheckboxGroupComponent from "../../../../components/checkbox/CheckboGroup";

interface StepInterestsProps {
    value: string;
    onChange: (v: string) => void;
    username?: string;
    origin?: string;
}

export default function StepInterests({ value, onChange, username, origin }: StepInterestsProps) {
  return (
    <>
      <StepperHeader
        title={`${username}, ¿Qué te gustaría aprender con nosotros?`}
        description="Elige los temas que más te interesen, así Vocaria ajustará el contenido a ti."
        showStepDots={origin === "footer" ? false : true}
        titleClassName={origin === "footer" ? "text-white" : ""}
        descriptionClassName={origin === "footer" ? "text-white" : ""}
      />
      <div className="flex flex-col md:flex-row  gap-4 md:gap-4">
        
        <CheckboxGroupComponent
          items={[
            {id: "wifi", name: "Wifi"},
            {id: "tv", name: "TV"},
            {id: "kitchen", name: "Kitchen"},
          ]}
          keyField="id"
          nameField="name"
          defaultSelected={["wifi"]}
          onChange={(v) => console.log("multiple ->", v)} // v: string[]
          selectionMode="single"
        />
      </div>
    </>
  );
}