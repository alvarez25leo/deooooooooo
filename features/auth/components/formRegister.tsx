"use client";

import * as React from "react";
import {Input} from "@heroui/input";
import {Button} from "@heroui/button";
import ArrowRightIcon from "@/common/icons/arrows/ArrowRightIcon";

type Country = {
  emoji: string;    // Ej: "🇵🇪"
  dialCode: string; // Ej: "+51"
  iso?: string;     // Ej: "PE"
};

export type IdentityValues = {
  fullName: string;
  email: string;
  phone: string; // sin validación, solo texto
};

type Props = {
  className?: string;
  defaultCountry?: Country;
  initialValues?: Partial<IdentityValues>;
  loading?: boolean;
  onSubmit?: (values: IdentityValues) => void | Promise<void>;
};

export default function StepIdentityFormMock({
  className,
  defaultCountry = {emoji: "🇵🇪", dialCode: "+51", iso: "PE"},
  initialValues,
  loading,
  onSubmit
}: Props) {
  const [fullName, setFullName] = React.useState(initialValues?.fullName ?? "");
  const [email, setEmail] = React.useState(initialValues?.email ?? "");
  const [phone, setPhone] = React.useState(initialValues?.phone ?? "");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit?.({fullName, email, phone});
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={[
        "w-full relative rounded-2xl p-6 md:p-8",
        "ring-1 ring-white/30",
        "shadow-2xl shadow-black/40",
        className || ""
      ].join(" ")}
    >
      <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-white/10 [mask-image:linear-gradient(180deg,white,transparent)]" />

      <header className="mb-15">
        <h2 className="text-2xl md:text-3xl font-bold text-white">Identificación</h2>
        <p className="text-base md:text-base text-white">Primero, cuéntanos quién eres</p>
      </header>

      <div className="space-y-4">
        <Input
          label="Nombre Completo"
          aria-label="Nombre Completo"
          radius="full"
          variant="faded"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          autoComplete="name"
          classNames={{
            inputWrapper: "bg-white/10 backdrop-blur-md shadow-lg",
            label: "text-white",
            input: "text-white",
          }}
        />

        <Input
          type="email"
          label="Correo electrónico"
          aria-label="Correo electrónico"
          radius="full"
          variant="faded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          classNames={{
            inputWrapper: "bg-white/10 data-[hover=true]:bg-white/15",
            label: "text-white",
            input: "text-white",
          }}
        />
        

        <Input
          type="tel"
          inputMode="tel"
          label="Número de WhatsApp"
          aria-label="Número de WhatsApp"
          placeholder="9 876 5432"
          radius="full"
          variant="faded"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          startContent={
            <div className="flex items-center gap-2 pl-1 pr-2">
              <span className="text-lg leading-none">{defaultCountry.emoji}</span>
              <span className="text-white/90">{defaultCountry.dialCode}</span>
            </div>
          }
          classNames={{
            inputWrapper: "bg-white/10 data-[hover=true]:bg-white/15",
            label: "text-white/80",
            input: "text-white",
          }}
        />
      </div>

      <div className="mt-10 flex justify-center">
        <Button
          type="submit"
          radius="full"
          isDisabled={!!loading}
          className="bg-[#FD88FF] text-white"
        >
          <span className="font-medium">Continuar</span>
          <span className="inline-flex items-center justify-center rounded-full">
            <ArrowRightIcon />
          </span>
        </Button>
      </div>
    </form>
  );
}
