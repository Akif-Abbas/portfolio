import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ComponentProps } from "react";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "ghost";
  /** `md` default; `lg` for hero CTAs */
  size?: "md" | "lg";
};

export function ButtonLink({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "btn btn-focus-ring",
        size === "md" && "btn-md",
        size === "lg" && "btn-lg",
        variant === "primary" &&
          "btn-primary hover:bg-foreground/88 hover:shadow-md hover:shadow-foreground/15 active:scale-[0.98] motion-reduce:active:scale-100",
        variant === "ghost" &&
          "btn-ghost hover:border-border hover:bg-muted/60 active:scale-[0.98] motion-reduce:active:scale-100",
        className,
      )}
      {...props}
    />
  );
}
