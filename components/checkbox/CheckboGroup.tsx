// components/checkbox/CheckboxGroupComponent.tsx
"use client";

import * as React from "react";
import { CheckboxGroup } from "@heroui/checkbox";

import { CustomCheckbox } from "@/components/checkbox/CustomCheckbox";
import PlusIcon from "@/common/icons/add/PlusIcon";

const themeAddNew = {
  primary: "bg-white text-dark",
  secondary: "bg-[#555555] text-white",
};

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
  allowAddNew?: boolean;
  onAddNewTopic?: (value: string) => void;
  classBaseCheckbox?: string;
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
  allowAddNew = false,
  onAddNewTopic,
  classBaseCheckbox,
}: Props) {
  const toArrayOfStrings = (v: Props["defaultSelected"]): string[] => {
    if (Array.isArray(v)) return v.map(String);
    if (v === undefined || v === null) return [];

    return [String(v)];
  };
  // Nuevo valor para el input de "Agregar uno..."
  const [newTopicValue, setNewTopicValue] = React.useState("");
  const [showInput, setShowInput] = React.useState(false);
  // Ya no se maneja localItems, solo items del padre

  const handleChange = (values: string[]) => {
    let next = values;

    // Si es selección única, conserva solo el último marcado
    if (selectionMode === "single") {
      next = values.length ? [values[values.length - 1]] : [];
    }
    onChange?.(selectionMode === "single" ? next[0] : next);
  };

  const plusIconRef = React.useRef<HTMLSpanElement>(null);
  const handleAddNewTopicInput = () => {
    if (newTopicValue.trim()) {
      onAddNewTopic?.(newTopicValue.trim());
      setNewTopicValue("");
      setShowInput(false);
    }
  };

  return (
    <div
      className={[
        "flex justify-center items-center gap-2 flex-wrap w-full",
        className || "",
      ].join(" ")}
    >
      <CheckboxGroup
        label={label}
        orientation={orientation}
        value={
          selectionMode === "single"
            ? toArrayOfStrings(defaultSelected).slice(0, 1)
            : toArrayOfStrings(defaultSelected)
        }
        onChange={handleChange}
      >
        <div className="flex justify-center items-center gap-2 flex-wrap">
          {items.map((item, idx) => {
            const keyVal = String(item[keyField]);
            const display = String(item[nameField] ?? item[keyField]);

            return (
              <CustomCheckbox
                key={keyVal || idx}
                value={keyVal}
                variant={CustomCheckboxVariant}
                classBase={classBaseCheckbox}
              >
                {display}
              </CustomCheckbox>
            );
          })}
        </div>
      </CheckboxGroup>
      {allowAddNew && (
        <div
          className={`px-3 rounded-full border-0 h-14 shadow-md text-dark font-semibold max-w-fit min-w-min inline-flex items-center ring-1 ring-primary ${themeAddNew[CustomCheckboxVariant || "primary"]} ${classBaseCheckbox}`}
        >
          {showInput ? (
            <div className="flex items-center gap-2">
              <input
                autoFocus
                className="border-0 outline-none ring-0 focus:ring-0 w-auto"
                value={newTopicValue}
                onBlur={(e) => {
                  if (
                    plusIconRef.current &&
                    plusIconRef.current.contains(e.relatedTarget as Node)
                  ) {
                    return;
                  }
                  setShowInput(false);
                  setNewTopicValue("");
                }}
                onChange={(e) => setNewTopicValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleAddNewTopicInput();
                  }
                  if (e.key === "Escape") {
                    setShowInput(false);
                    setNewTopicValue("");
                  }
                }}
              />
              <span
                ref={plusIconRef}
                className="h-6 w-6 p-1.5 flex items-center justify-center rounded-full cursor-pointer bg-primary/50 text-primary"
                tabIndex={-1}
                onClick={handleAddNewTopicInput}
              >
                <PlusIcon />
              </span>
            </div>
          ) : (
            <div
              className="cursor-pointer flex items-center gap-2"
              onClick={() => setShowInput(true)}
            >
              Agregar uno...
              <span className="h-6 w-6 p-1.5 flex items-center justify-center bg-customgray rounded-full">
                <PlusIcon />
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
