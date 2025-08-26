// components/checkbox/CheckboxGroupComponent.tsx
"use client";

import * as React from "react";
import {CheckboxGroup} from "@heroui/checkbox";
import {CustomCheckbox} from "@/components/checkbox/CustomCheckbox";

type Props = {
  /** Lista de opciones, ej: [{ id: 'wifi', name: 'Wifi' }, ...] */
  items: Array<Record<string, any>>;
  /** Nombre del campo que actúa como "key" a devolver (default: "key") */
  keyField?: string;
  /** Nombre del campo a mostrar al usuario (default: "name") */
  nameField?: string;

  /** "single" = solo una opción; "multiple" = varias (default) */
  selectionMode?: "single" | "multiple";

  /** Selección inicial; acepta string/number o array (se normaliza internamente) */
  defaultSelected?: string | number | Array<string | number>;

  /** Callback: en single -> string | undefined; en multiple -> string[] */
  onChange?: (value: string | string[] | undefined) => void;

  /** Presentación */
  label?: string;
  orientation?: "horizontal" | "vertical";
  className?: string;
  CustomCheckboxVariant?: "primary" | "secondary";
};

export default function CheckboxGroupComponent({
  items,
  keyField = "key",
  nameField = "name",
  selectionMode = "multiple",
  defaultSelected = [],
  onChange,
  label,
  orientation = "horizontal",
  className,
  CustomCheckboxVariant,
}: Props) {
  const toArrayOfStrings = (v: Props["defaultSelected"]): string[] => {
    if (Array.isArray(v)) return v.map(String);
    if (v === undefined || v === null) return [];
    return [String(v)];
  };

  const [selected, setSelected] = React.useState<string[]>(
    toArrayOfStrings(defaultSelected)
  );

  const handleChange = (values: string[]) => {
    let next = values;
    // Si es selección única, conserva solo el último marcado
    if (selectionMode === "single") {
      next = values.length ? [values[values.length - 1]] : [];
    }
    setSelected(next);
    onChange?.(selectionMode === "single" ? next[0] : next);
  };

  return (
    <div className={["w-full", className || ""].join(" ")}>
      <CheckboxGroup
        label={label}
        orientation={orientation}
        value={selected}
        onChange={handleChange}
      >
        <div className="flex justify-center items-center gap-2 flex-wrap w-full">
          {items.map((item, idx) => {
            const keyVal = String(item[keyField]);
            const display = String(item[nameField] ?? item[keyField]);
            return (
              <CustomCheckbox key={keyVal || idx} value={keyVal} variant={CustomCheckboxVariant}>
                {display}
              </CustomCheckbox>
            );
          })}
        </div>
      </CheckboxGroup>
    </div>
  );
}

