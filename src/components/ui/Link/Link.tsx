import NextLink from "next/link";
import { cn } from "@/utils/cn";
import styles from "./Link.module.css";

export type LinkVariant = "default" | "subtle" | "inverse";

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: LinkVariant;
  external?: boolean;
  children: React.ReactNode;
}

export function Link({
  href,
  variant = "default",
  external,
  className,
  children,
  ...rest
}: LinkProps) {
  const isExternal = external ?? (href.startsWith("http") || href.startsWith("//"));
  const classNames = cn(styles.link, styles[variant], className);

  if (isExternal) {
    return (
      <a
        href={href}
        className={classNames}
        target="_blank"
        rel="noopener noreferrer"
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <NextLink href={href} className={classNames} {...rest}>
      {children}
    </NextLink>
  );
}
