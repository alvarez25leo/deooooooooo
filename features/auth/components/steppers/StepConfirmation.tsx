import StepperHeader from "@/features/auth/components/steppers/StepperHeader";
import WhatsAppButton from "@/components/buttons/WhatsAppButton";

interface StepConfirmationProps {
  origin?: string;
  username: string;
}

export default function StepConfirmation({ origin, username }: StepConfirmationProps) {

  const  PHONE_BOT= "51947199081";
  const handleWhatsApp = () => {
    window.open(`https://api.whatsapp.com/send/?phone=${PHONE_BOT}`, "_blank");
  };

  return (
    <div className="flex flex-col">
        <StepperHeader
        title={`¡Listo, ${username}🎉!`}
        description="Tu perfil está configurado. En breve recibirás tu primer concepto personalizado en WhatsApp."
        showStepDots={origin === "footer" ? false : true}
        titleClassName={origin === "footer" ? "text-white" : ""}
        descriptionClassName={origin === "footer" ? "text-white" : ""}
        />
        <div className="flex justify-center">
            <WhatsAppButton  handleClick={handleWhatsApp} className={origin === "footer" ? "text-white ring-0" : ""} />
        </div>

      </div>
  );
}

