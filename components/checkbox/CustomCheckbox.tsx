import React from "react";
import {CheckIcon} from "@/common/icons/check/CheckIcon";
import {useCheckbox} from "@heroui/checkbox";
import {Chip} from "@heroui/chip";
import {tv} from "tailwind-variants";
import {VisuallyHidden} from "@react-aria/visually-hidden";

type Props = {
  variant?: "primary" | "secondary";
} & Record<string, any>;

export const CustomCheckbox = ({variant = "primary", ...props}: Props) => {
  const checkbox = tv({
    slots: {
      // ——— estilos base por defecto (primary) ———
      base: "border-0 bg-white hover:bg-primary h-14 shadow-md",
      content: "text-dark font-semibold",
    },
    variants: {
      isSelected: {
        true: {
          base: "border-primary bg-primary",
          content: "text-dark",
        },
      },
      isFocusVisible: {
        true: {
          base: "outline-solid outline-transparent ring-2 ring-focus ring-offset-2 ring-offset-background",
        },
      },
      variant: {
        primary: {
          base: "",
          content: "",
        },
        secondary: {
          base: "bg-white/20 ",
          content: "text-white",
        },
      },
    },
    compoundVariants: [
      {
        variant: "secondary",
        isSelected: true,
        class: {
            base: "bg-primary",
            content: "text-white",
        },
      },
    ],
  });

  const {
    children,
    isSelected,
    isFocusVisible,
    getBaseProps,
    getLabelProps,
    getInputProps,
  } = useCheckbox({
    ...props,
  });

  const labelProps = getLabelProps();
  const { ref, ...safeLabelProps } = labelProps;

  const styles = checkbox({isSelected, isFocusVisible, variant});

  return (
    <label {...getBaseProps()}>
      <VisuallyHidden>
        <input {...getInputProps()} />
      </VisuallyHidden>
      <Chip
        classNames={{
          base: styles.base(),
          content: styles.content(),
        }}
        color={variant === "secondary" ? "secondary" : "primary"}
        variant={variant === "primary" ? "flat" : undefined}
        {...safeLabelProps}
      >
        {children ? children : isSelected ? "Enabled" : "Disabled"}
      </Chip>
    </label>
  );
};
