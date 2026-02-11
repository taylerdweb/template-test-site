"use client";

import { forwardRef } from "react";
import { FormField } from "../FormField/FormField";
import { cn } from "@/utils/cn";
import styles from "./Checkbox.module.css";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  id: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      hint,
      error,
      required,
      id,
      className,
      ...inputProps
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
        <input
          ref={ref}
          type="checkbox"
          id={id}
          className={cn(styles.checkbox, className)}
          {...inputProps}
        />
      </FormField>
    );
  }
);

Checkbox.displayName = "Checkbox";
