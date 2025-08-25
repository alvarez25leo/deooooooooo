import { Input } from "@heroui/input";
import CustomInput from "@/components/inputs/CustomInput";
import PEFlagIcon from "@/common/icons/flags/PEFlagIcon";
import StepperHeader from "./StepperHeader";

interface StepIdentityProps {
  value: string;
  onChange: (v: string) => void;
  origin?: string;
}

export default function StepIdentity({ value, onChange, origin }: StepIdentityProps) {
  return (
    <>
      <StepperHeader
        title="Identificación"
        description="Primero, cuéntanos quién eres"
        showStepDots={true}
        titleClassName={origin === "footer" ? "text-white" : ""}
        descriptionClassName={origin === "footer" ? "text-white" : ""}
      />
      <div className={origin === "footer" ? "flex flex-col gap-4" : "flex flex-col md:flex-row gap-4 md:gap-4"}>
        <CustomInput
          isRequired
          label="Nombre Completo"
          name='fullName'
          theme={origin === "footer" ? "secondary" : "primary"}
        />
        <CustomInput
          isRequired
          label="Correo electrónico"
          name='email'
          theme={origin === "footer" ? "secondary" : "primary"}
        />
        <CustomInput
          isRequired
          name='phone'
          theme={origin === "footer" ? "secondary" : "primary"}
          startContent={
            <div className="flex items-center gap-2 pl-1 pr-2">
              <span className="flex w-5"><PEFlagIcon /></span>
              <span className={origin === "footer" ? "text-white" : "text-[#555555]"}>+51</span>
            </div>
          }
        />
      </div>
    </>
  );
}