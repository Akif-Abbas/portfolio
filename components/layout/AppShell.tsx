import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type AppShellProps = {
  children: ReactNode;
  /** Optional class on `<main>` (e.g. page-specific background) */
  mainClassName?: string;
};

/**
 * Global chrome: sticky header, flexible main, footer.
 * Wrap all marketing pages in this shell for consistent structure.
 */
export function AppShell({ children, mainClassName }: AppShellProps) {
  return (
    <>
      <SiteHeader />
      <main
        id="main-content"
        className={cn(
          "flex min-h-[60vh] flex-1 flex-col bg-background",
          mainClassName,
        )}
      >
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
