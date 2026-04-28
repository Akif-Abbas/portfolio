import { Container } from "@/components/layout/Container";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border/70 section-y-tight">
      <Container className="flex flex-col gap-ds-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="type-nav font-medium text-muted-foreground">
          © {new Date().getFullYear()} Studio
        </p>
        <p className="type-caption uppercase">Next.js · Tailwind · Framer Motion</p>
      </Container>
    </footer>
  );
}
