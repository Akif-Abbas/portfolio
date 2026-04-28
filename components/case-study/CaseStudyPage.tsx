import { CaseStudyTemplate } from "@/components/case-study/template/CaseStudyTemplate";
import { Container } from "@/components/layout/Container";
import type { CaseStudy } from "@/data";
import Link from "next/link";

type CaseStudyPageProps = {
  study: CaseStudy;
};

export function CaseStudyPage({ study }: CaseStudyPageProps) {
  return (
    <article>
      <Container className="pt-9 pb-3 sm:pt-11">
        <nav aria-label="Breadcrumb">
          <Link
            href="/#projects"
            className="type-nav inline-flex tracking-wide transition-colors duration-300 hover:text-foreground"
          >
            ← All projects
          </Link>
        </nav>
      </Container>

      <CaseStudyTemplate study={study} />
    </article>
  );
}
