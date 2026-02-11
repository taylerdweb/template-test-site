import { cn } from "@/utils/cn";
import styles from "./Card.module.css";

export type CardVariant = "base" | "raised" | "outline";
export type CardPadding = "sm" | "md" | "lg";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
  as?: "div" | "article" | "section";
}

export function Card({
  variant = "base",
  padding = "md",
  as: Component = "div",
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <Component
      className={cn(styles.card, styles[variant], styles[`padding-${padding}`], className)}
      {...rest}
    >
      {children}
    </Component>
  );
}
