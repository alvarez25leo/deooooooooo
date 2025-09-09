import { Input } from "@heroui/input";

type CustomInputFormProps = {
  isError?: boolean;
} & React.ComponentProps<typeof Input>;

export default function CustomInputForm({ isError, ...props }: CustomInputFormProps) {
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
      {...props}
    />
  );
}