import { cn } from "@/utils/cn";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "secondary" | "tertiary" | "ghost" | "link";
export type ButtonSize = "sm" | "md" | "lg";

type BaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  isLoading?: boolean;
  fullWidth?: boolean;
  className?: string;
  children: React.ReactNode;
};

export type ButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

export type ButtonLinkProps = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type Props = ButtonProps | ButtonLinkProps;

function isLinkProps(props: Props): props is ButtonLinkProps {
  return "href" in props && props.href != null;
}

export function Button(props: Props) {
  const {
    variant = "primary",
    size = "md",
    leftIcon,
    rightIcon,
    isLoading = false,
    fullWidth = false,
    className,
    children,
    ...rest
  } = props;

  const isDisabled =
    isLoading ||
    ("disabled" in rest && rest.disabled);

  const classNames = cn(
    styles.button,
    styles[variant],
    styles[size],
    fullWidth && styles.fullWidth,
    className
  );

  const content = (
    <>
      {isLoading && <span className={styles.spinner} aria-hidden />}
      {!isLoading && leftIcon && <span className={styles.leftIcon}>{leftIcon}</span>}
      <span className={isLoading ? styles.hidden : undefined}>{children}</span>
      {!isLoading && rightIcon && <span className={styles.rightIcon}>{rightIcon}</span>}
    </>
  );

  if (isLinkProps(props)) {
    const { href, ...linkRest } = props;
    return (
      <a
        href={href}
        className={classNames}
        aria-busy={isLoading}
        aria-disabled={isDisabled}
        {...linkRest}
      >
        {content}
      </a>
    );
  }

  // Omit type so we always use "button"
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- intentionally omitted
  const { type, ...buttonRest } = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      type="button"
      className={classNames}
      disabled={isDisabled}
      aria-busy={isLoading}
      {...buttonRest}
    >
      {content}
    </button>
  );
}
