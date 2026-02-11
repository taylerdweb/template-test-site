import { clsx, type ClassValue } from "clsx";

/**
 * Combine class names. Use for conditional/merged className in components.
 */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}
