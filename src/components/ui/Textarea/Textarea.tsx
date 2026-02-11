"use client";

import { forwardRef } from "react";
import { FormField } from "../FormField/FormField";
import { cn } from "@/utils/cn";
import styles from "./Textarea.module.css";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  id: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      hint,
      error,
      required,
      id,
      className,
      ...textareaProps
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
        <textarea
          ref={ref}
          id={id}
          className={cn(styles.textarea, className)}
          {...textareaProps}
        />
      </FormField>
    );
  }
);

Textarea.displayName = "Textarea";
