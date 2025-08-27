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
        description="Tu perfil ya está configurado y en unos segundos recibirás en WhatsApp tu primer concepto hecho a tu medida ✨. Prepárate, porque lo que viene te va a encantar 😍."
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

