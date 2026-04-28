import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Max-width + horizontal padding aligned to `--layout-container-*` in `globals.css`.
 * Use for all primary content columns site-wide.
 */
export function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[var(--layout-container-max)] px-[var(--layout-container-px)] sm:px-[var(--layout-container-px-sm)] lg:px-[var(--layout-container-px-lg)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
