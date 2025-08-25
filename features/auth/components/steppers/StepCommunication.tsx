import StepperHeader from "@/features/auth/components/steppers/StepperHeader";
import CheckboxGroupComponent from "@/components/checkbox/CheckboGroup";
import { communicationStyleItems } from "@/features/auth/enums/communication-style";

interface StepCommunicationProps {
  value: string;
  onChange: (v: string) => void;
  username?: string;
  origin?: string;
}

export default function StepCommunication({ value, onChange, username, origin }: StepCommunicationProps) {
  return (
    <>
      <StepperHeader
        title={`${username}, ¿Cómo prefieres que te hable tu bot?`}
        description="Elige el tono de comunicación que más encaje contigo."
        showStepDots={origin === "footer" ? false : true}
        titleClassName={origin === "footer" ? "text-white" : ""}
        descriptionClassName={origin === "footer" ? "text-white" : ""}
      />
      <div className="flex justify-center align-center gap-4 md:gap-4">
        <CheckboxGroupComponent
          items={communicationStyleItems}
          keyField="id"
          nameField="name"
          onChange={(v) => console.log("single ->", v)}
          selectionMode="single"
          CustomCheckboxVariant={origin === "footer" ? "secondary" : "primary"}
        />
      </div>
    </>
  );
}