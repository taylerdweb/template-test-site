import { cn } from "@/utils/cn";
import styles from "./Container.module.css";

export type ContainerSize = "sm" | "md" | "lg" | "xl";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
  as?: "div" | "section" | "article" | "main";
}

export function Container({
  size = "md",
  as: Component = "div",
  className,
  children,
  ...rest
}: ContainerProps) {
  return (
    <Component
      className={cn(styles.container, styles[size], className)}
      {...rest}
    >
      {children}
    </Component>
  );
}
