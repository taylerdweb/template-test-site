"use client";

import { forwardRef } from "react";
import { FormField } from "../FormField/FormField";
import { cn } from "@/utils/cn";
import styles from "./Input.module.css";

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  id: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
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
          id={id}
          className={cn(styles.input, className)}
          {...inputProps}
        />
      </FormField>
    );
  }
);

Input.displayName = "Input";
