import { useEffect, useState } from "react";

import StepperHeader from "@/features/auth/components/steppers/StepperHeader";
import WhatsAppButton from "@/components/buttons/WhatsAppButton";

interface StepConfirmationProps {
  origin?: string;
  username: string;
}

export default function StepConfirmation({
  origin,
  username,
}: StepConfirmationProps) {
  const PHONE_BOT = "51947199081";
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleWhatsApp = () => {
    window.open(`https://api.whatsapp.com/send/?phone=${PHONE_BOT}`, "_blank");
  };

  return (
    <div className="relative flex flex-col w-50% overflow-hidden">
      {showConfetti && (
        <>
          <img
            alt="Confeti"
            className="absolute w-full h-full object-cover z-0 pointer-events-none block select-none [caret-color:transparent]"
            src="/illustrations/Confeti.gif"
          />
        </>
      )}
      <StepperHeader
        description="Tu perfil ya está configurado y en unos segundos recibirás en WhatsApp tu primer concepto hecho a tu medida ✨. Prepárate, porque lo que viene te va a encantar 😍."
        descriptionClassName={
          origin === "footer"
            ? "text-white text-center font-semibold mt-5"
            : "text-center font-semibold mt-10"
        }
        showStepDots={origin === "footer" ? false : true}
        title={`¡Listo, ${username}🎉!`}
        titleClassName={
          origin === "footer"
            ? "text-white text-center text-3xl mt-10"
            : "text-center text-3xl mt-10"
        }
      />
      <div className="flex justify-center mb-10">
        <WhatsAppButton
          className={origin === "footer" ? "text-white ring-0" : ""}
          handleClick={handleWhatsApp}
        />
      </div>
    </div>
  );
}
