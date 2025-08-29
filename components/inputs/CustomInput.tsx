import { Input } from "@heroui/input";

type CustomInputProps = {
  theme?: "primary" | "secondary";

} & React.ComponentProps<typeof Input>;

export default function CustomInput({ theme = "primary", isError, ...props }: CustomInputProps & { isError?: boolean }) {
  let themeStyles =
    theme === "primary"
      ? {
          inputWrapper: "bg-white shadow-[0_8px_32px_0_rgba(35,39,47,0.06)] border-0 h-14",
          label: "text-[#555555]",
          input: "text-[#555555] placeholder:text-[#555555] autofill-dark",
        }
      : {
          inputWrapper: "bg-white/10 border-0 h-14",
          label: "text-white ",
          input: "text-white placeholder:text-white autofill-white",
        };

  if (isError) {
    themeStyles = {
      ...themeStyles,
      inputWrapper: `${themeStyles.inputWrapper} ${theme === "primary" ? "bg-brand/8 border-0 ring-2 ring-brand/60" : "bg-brand/10 ring-2 ring-brand"} `,
      input: `${theme === "primary" ? "" : "text-white placeholder:text-white"}`,
    };
  }

  return (
    <Input
        color="secondary"
        radius="full"
        variant="faded"
        classNames={themeStyles}
        {...props}
    />
  );
}