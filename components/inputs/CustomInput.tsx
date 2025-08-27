import { Input } from "@heroui/input";

type CustomInputProps = {
  theme?: "primary" | "secondary";

} & React.ComponentProps<typeof Input>;

export default function CustomInput({ theme = "primary", isError, ...props }: CustomInputProps & { isError?: boolean }) {
  let themeStyles =
    theme === "primary"
      ? {
          inputWrapper: "bg-white/40 backdrop-blur-md shadow-lg border-0 ring-1 ring-white h-14",
          label: "text-[#555555]",
          input: "text-[#555555]",
        }
      : {
          inputWrapper: "bg-white/10 backdrop-blur-md shadow-lg border-0 ring-1 ring-white/30 h-14",
          label: "text-white",
          input: "text-white",
        };

  if (isError) {
    themeStyles = {
      ...themeStyles,
      inputWrapper: `${themeStyles.inputWrapper} bg-[#E8243866]`,
      label: "text-white",
      input: "text-white",
    };
  }

  return (
    <Input
        labelPlacement="inside"
        radius="full"
        variant="faded"
        {...(theme === "secondary" || isError ? { color: "primary" } : {})}
        classNames={themeStyles}
        {...props}
    />
  );
}