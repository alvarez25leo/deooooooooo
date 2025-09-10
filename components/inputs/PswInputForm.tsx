import React from "react";
import { EyeFilledIcon } from "@/common/icons/all/EyeFilledIcon";
import { EyeSlashFilledIcon } from "@/common/icons/all/EyeSlashFilledIcon";
import { Input } from "@heroui/input";

type CustomInputFormProps = {
  isError?: boolean;
} & React.ComponentProps<typeof Input>;

export default function CustomInputForm({ isError, ...props }: CustomInputFormProps) {
  const [isVisible, setIsVisible] = React.useState(false);
  const toggleVisibility = () => setIsVisible(!isVisible);
  let themeStyles = {
    inputWrapper: "bg-white border-0 ring-1 ring-customgray/40",
    label: "text-[#555555]",
    input: "text-[#555555] placeholder:text-[#555555] autofill-dark",
  };

  if (isError) {
    themeStyles = {
      ...themeStyles,
      inputWrapper: `${themeStyles.inputWrapper} border-0 ring-2 ring-brand/60`,
      input: "",
    };
  }

  return (
    <Input
      color="secondary"
      radius="full"
      variant="faded"
      classNames={themeStyles}
      type={isVisible ? "text" : "password"}
      endContent={
        <button
          aria-label="toggle password visibility"
          className="focus:outline-solid outline-transparent"
          type="button"
          onClick={toggleVisibility}
        >
          {isVisible ? (
            <EyeSlashFilledIcon className="text-xl text-primary pointer-events-none " />
          ) : (
            <EyeFilledIcon className="text-xl text-primary pointer-events-none" />
          )}
        </button>
      }
      {...props}
    />
  );
}