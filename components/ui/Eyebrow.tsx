import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  className?: string;
};

/** Uses global `type-eyebrow` from `app/globals.css` */
export function Eyebrow({ children, className }: EyebrowProps) {
  return <p className={cn("type-eyebrow", className)}>{children}</p>;
}
