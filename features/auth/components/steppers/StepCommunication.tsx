import StepperHeader from "@/features/auth/components/steppers/StepperHeader";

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
      <div className="flex flex-col md:flex-row  gap-4 md:gap-4">

      </div>
    </>
  );
}