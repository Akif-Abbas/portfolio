import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type SectionSpacing = "default" | "tight" | "none";

type SectionProps = {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
  spacing?: SectionSpacing;
  /**
   * Renders full-bleed behind the padded `Container` (e.g. `AmbientField`).
   * Enables `relative overflow-hidden` on the section and raises container stacking.
   */
  bleedBackground?: ReactNode;
};

/**
 * Full-bleed section with shared vertical rhythm + inner `Container`.
 * Prefer this over ad-hoc `section` + `Container` pairs for consistency.
 */
export function Section({
  children,
  className,
  containerClassName,
  id,
  spacing = "default",
  bleedBackground,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        spacing === "default" && "section-y",
        spacing === "tight" && "section-y-tight",
        bleedBackground && "relative overflow-hidden",
        className,
      )}
    >
      {bleedBackground}
      <Container
        className={cn(bleedBackground && "relative z-10", containerClassName)}
      >
        {children}
      </Container>
    </section>
  );
}
