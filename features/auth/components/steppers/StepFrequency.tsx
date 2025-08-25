import StepperHeader from "./StepperHeader";

interface StepFrequencyProps {
  value: string;
  onChange: (v: string) => void;
  username?: string;
  origin?: string;
}

export default function StepFrequency({ value, onChange, username, origin }: StepFrequencyProps) {
  return (
    <>
      <StepperHeader
        title={`${username}, ¿Cada cuánto quieres recibir tus aprendizajes?`}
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