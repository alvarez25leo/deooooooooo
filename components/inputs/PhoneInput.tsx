import CustomInput from "@/components/inputs/CustomInput";
import PEFlagIcon from "@/common/icons/flags/PEFlagIcon";
import React from "react";

interface PhoneInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  errorMessage?: string;
  isInvalid?: boolean;
  theme?: "primary" | "secondary";
  touched?: boolean;
  isError?: boolean;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
}

//Rule
const formatPhone = (val: string) => {
  const digits = val.replace(/\D/g, "").slice(0, 9);
  return digits.replace(/(\d{3})/g, "$1 ").trim();
};

const PhoneInput: React.FC<PhoneInputProps> = ({
  value,
  onChange,
  errorMessage,
  isInvalid,
  theme = "primary",
  touched,
  isError,
  onFocus,
}) => (
  <CustomInput
    isRequired
    isError={isError}
    name="phone"
    theme={theme}
    startContent={
      <div className="flex items-center gap-2 pl-1 pr-2">
        <span className="flex w-5"><PEFlagIcon /></span>
        <span className={theme === "primary" ? "text-[#555555]" : "text-white"}>+51</span>
      </div>
    }
    onChange={(e) => {
      const raw = e.target.value.replace(/\D/g, "").slice(0, 9);
      if (raw !== value) {
        const event = { ...e };
        event.target.value = raw;
        onChange(event as React.ChangeEvent<HTMLInputElement>);
      }
    }}
    value={formatPhone(value)}
    errorMessage={touched ? errorMessage : undefined}
    isInvalid={!!isInvalid && !!touched}
    maxLength={11}
    inputMode="numeric"
    pattern="[0-9 ]*"
    onFocus={onFocus}
    
  />
);

export default PhoneInput;