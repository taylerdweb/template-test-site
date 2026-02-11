import { cn } from "@/utils/cn";
import styles from "./Stack.module.css";

export type StackDirection = "vertical" | "horizontal";
export type StackGap = "xs" | "sm" | "md" | "lg" | "xl";
export type Align = "start" | "center" | "end" | "stretch" | "baseline";
export type Justify = "start" | "center" | "end" | "between" | "around" | "evenly";

export interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: StackDirection;
  gap?: StackGap;
  align?: Align;
  justify?: Justify;
  as?: "div" | "section" | "article";
}

export function Stack({
  direction = "vertical",
  gap = "md",
  align,
  justify,
  as: Component = "div",
  className,
  children,
  ...rest
}: StackProps) {
  return (
    <Component
      className={cn(
        styles.stack,
        styles[`direction-${direction}`],
        styles[`gap-${gap}`],
        align && styles[`align-${align}`],
        justify && styles[`justify-${justify}`],
        className
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}
