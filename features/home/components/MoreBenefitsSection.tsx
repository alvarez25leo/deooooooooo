import * as React from "react";

import MoreBenefitsSectionFeed from "@/features/home/components/MoreBenefitsSectionFeed";

export default function MoreBenefitsSection() {
  return (
    <section className="w-full flex flex-col  items-center md:items-start md:flex-row gap-10 md:gap-10 mx-auto max-w-6xl mt-0 md:mt-40">
      <div className="flex-1">
        <MoreBenefitsSectionFeed />
      </div>
      <div className="flex-1 flex flex-col items-center justify-center">
        <img
          alt="Ilustración de notificación"
          className="w-[70%] h-auto mx-auto"
          src="/illustrations/notification.gif"
        />
        <img
          alt="Conversación en WhatsApp"
          className="w-full h-auto mx-auto"
          src="/illustrations/phone.webp"
        />
      </div>
    </section>
  );
}
