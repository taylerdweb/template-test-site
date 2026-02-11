import { cn } from "@/utils/cn";
import styles from "./Typography.module.css";

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
type TextSize = "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl" | "4xl";
type Tone = "primary" | "secondary" | "muted" | "inverse";
type Align = "start" | "center" | "end";

const HEADING_TAG: Record<HeadingLevel, "h1" | "h2" | "h3" | "h4" | "h5" | "h6"> = {
  1: "h1",
  2: "h2",
  3: "h3",
  4: "h4",
  5: "h5",
  6: "h6",
};

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level: HeadingLevel;
  size?: TextSize;
  tone?: Tone;
  align?: Align;
  clampLines?: number;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

export function Heading({
  level,
  size = level <= 2 ? (level === 1 ? "3xl" : "2xl") : "xl",
  tone = "primary",
  align,
  clampLines,
  as,
  className,
  children,
  style,
  ...rest
}: HeadingProps) {
  const Component = as ?? HEADING_TAG[level];
  return (
    <Component
      className={cn(
        styles.heading,
        styles[`size-${size}`],
        styles[`tone-${tone}`],
        align && styles[`align-${align}`],
        clampLines && styles.clampLines,
        className
      )}
      style={
        clampLines
          ? { ...style, WebkitLineClamp: clampLines }
          : style
      }
      {...rest}
    >
      {children}
    </Component>
  );
}

export interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  size?: TextSize;
  tone?: Tone;
  align?: Align;
  clampLines?: number;
  as?: "p" | "span";
  muted?: boolean;
}

export function Text({
  size = "base",
  tone,
  align,
  clampLines,
  as: Component = "p",
  muted,
  className,
  children,
  style,
  ...rest
}: TextProps) {
  const toneClass = tone ?? (muted ? "muted" : "primary");
  return (
    <Component
      className={cn(
        styles.text,
        styles[`size-${size}`],
        styles[`tone-${toneClass}`],
        align && styles[`align-${align}`],
        clampLines && styles.clampLines,
        className
      )}
      style={
        clampLines
          ? { ...style, WebkitLineClamp: clampLines }
          : style
      }
      {...rest}
    >
      {children}
    </Component>
  );
}

export interface OverlineProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
  children: React.ReactNode;
}

export function Overline({
  tone = "muted",
  className,
  children,
  ...rest
}: OverlineProps) {
  return (
    <span
      className={cn(styles.overline, styles[`tone-${tone}`], className)}
      {...rest}
    >
      {children}
    </span>
  );
}
