import React from "react";
import { CheckIcon } from "@/common/icons/check/CheckIcon";
import {useCheckbox, } from "@heroui/checkbox";
import { Chip } from "@heroui/chip";
import { tv } from "tailwind-variants";
import {VisuallyHidden} from "@react-aria/visually-hidden";

export const CustomCheckbox = (props) => {
  const checkbox = tv({
    slots: {
      base: "border-0 bg-white/40 ring-1 ring-white hover:bg-white/50 h-12 shadow-md",
      content: "text-[#555555]",
    },
    variants: {
      isSelected: {
        true: {
          base: "border-primary bg-primary bg-[#FD88FF33] hover:bg-[#FD88FF33]",
          content: "text-[#555555]",
        },
      },
      isFocusVisible: {
        true: {
          base: "outline-solid outline-transparent ring-2 ring-focus ring-offset-2 ring-offset-background",
        },
      },
    },
  });

  const {children, isSelected, isFocusVisible, getBaseProps, getLabelProps, getInputProps} =
    useCheckbox({
      ...props,
    });

  const styles = checkbox({isSelected, isFocusVisible});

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
        color="primary"
        startContent={isSelected ? <CheckIcon className="ml-1" /> : null}
        variant="faded"
        {...getLabelProps()}
      >
        {children ? children : isSelected ? "Enabled" : "Disabled"}
      </Chip>
    </label>
  );
};
