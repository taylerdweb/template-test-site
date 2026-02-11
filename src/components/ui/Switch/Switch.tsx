"use client";

import { forwardRef } from "react";
import { FormField } from "../FormField/FormField";
import { cn } from "@/utils/cn";
import styles from "./Switch.module.css";

export interface SwitchProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  id: string;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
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
        <span className={styles.track}>
          <input
            ref={ref}
            type="checkbox"
            role="switch"
            id={id}
            className={cn(styles.switch, className)}
            {...inputProps}
          />
          <span className={styles.thumb} aria-hidden />
        </span>
      </FormField>
    );
  }
);

Switch.displayName = "Switch";
