"use client";

import { forwardRef } from "react";
import { FormField } from "../FormField/FormField";
import { cn } from "@/utils/cn";
import styles from "./Radio.module.css";

export interface RadioProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  id: string;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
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
          type="radio"
          id={id}
          className={cn(styles.radio, className)}
          {...inputProps}
        />
      </FormField>
    );
  }
);

Radio.displayName = "Radio";
