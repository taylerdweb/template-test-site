import { cn } from "@/utils/cn";
import styles from "./Grid.module.css";

export interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
  columnsSm?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
  columnsMd?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
  columnsLg?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
  gap?: "xs" | "sm" | "md" | "lg" | "xl";
  as?: "div" | "section" | "article";
}

export function Grid({
  columns = 1,
  columnsSm,
  columnsMd,
  columnsLg,
  gap = "md",
  as: Component = "div",
  className,
  children,
  ...rest
}: GridProps) {
  return (
    <Component
      className={cn(
        styles.grid,
        styles[`cols-${columns}`],
        columnsSm && styles[`cols-sm-${columnsSm}`],
        columnsMd && styles[`cols-md-${columnsMd}`],
        columnsLg && styles[`cols-lg-${columnsLg}`],
        styles[`gap-${gap}`],
        className
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}
