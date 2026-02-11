import { cn } from "@/utils/cn";
import styles from "./Alert.module.css";

export type AlertVariant = "info" | "success" | "warning" | "danger";

export interface AlertProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: AlertVariant;
  title?: React.ReactNode;
  children: React.ReactNode;
}

export function Alert({
  variant = "info",
  title,
  children,
  className,
  ...rest
}: AlertProps) {
  const role = variant === "danger" || variant === "warning" ? "alert" : "status";
  return (
    <div
      role={role}
      className={cn(styles.alert, styles[variant], className)}
      {...rest}
    >
      {title && <div className={styles.title}>{title}</div>}
      <div className={styles.content}>{children}</div>
    </div>
  );
}
