import React from "react";

import CustomInputForm from "@/components/inputs/CustomInputForm";
import PEFlagIcon from "@/common/icons/flags/PEFlagIcon";

interface PhoneInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  errorMessage?: string;
  isInvalid?: boolean;
  touched?: boolean;
  isError?: boolean;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
}

//Rule
const formatPhone = (val: string) => {
  const digits = val.replace(/\D/g, "").slice(0, 9);

  return digits.replace(/(\d{3})/g, "$1 ").trim();
};

const PhoneInputForm: React.FC<PhoneInputProps> = ({
  value,
  onChange,
  errorMessage,
  isInvalid,
  touched,
  isError,
  onFocus,
}) => (
  <CustomInputForm
    isRequired
    errorMessage={touched ? errorMessage : undefined}
    inputMode="numeric"
    isError={isError}
    isInvalid={!!isInvalid && !!touched}
    maxLength={11}
    name="phone"
    pattern="[0-9 ]*"
    startContent={
      <div className="flex items-center gap-2 pl-1 pr-2">
        <span className="flex w-5">
          <PEFlagIcon />
        </span>
        <span className="text-[#555555]">+51</span>
      </div>
    }
    value={formatPhone(value)}
    onChange={(e) => {
      const raw = e.target.value.replace(/\D/g, "").slice(0, 9);

      if (raw !== value) {
        const event = { ...e };

        event.target.value = raw;
        onChange(event as React.ChangeEvent<HTMLInputElement>);
      }
    }}
    onFocus={onFocus}
  />
);

export default PhoneInputForm;
