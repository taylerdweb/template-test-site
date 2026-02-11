"use client";

import { forwardRef } from "react";
import { FormField } from "../FormField/FormField";
import { cn } from "@/utils/cn";
import styles from "./Select.module.css";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  id: string;
  options: SelectOption[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      hint,
      error,
      required,
      id,
      options,
      placeholder,
      className,
      ...selectProps
    },
    ref
  ) => {
    return (
      <FormField
        label={label}
        hint={hint}
        error={error}
        required={required}
        id={id}
      >
        <select
          ref={ref}
          id={id}
          className={cn(styles.select, className)}
          {...selectProps}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option
              key={opt.value}
              value={opt.value}
              disabled={opt.disabled}
            >
              {opt.label}
            </option>
          ))}
        </select>
      </FormField>
    );
  }
);

Select.displayName = "Select";
