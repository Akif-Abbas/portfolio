"use client";

import { Container } from "@/components/layout/Container";
import { ScrollReveal } from "@/components/case-study/template/ScrollReveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/utils";
import type { CaseStudy } from "@/data";
import Image from "next/image";
import type { ReactNode } from "react";

type CaseStudyTemplateProps = {
  study: CaseStudy;
};

const prose = "type-body sm:type-body-lg";

function SectionShell({
  eyebrow,
  title,
  children,
  className,
  contentClassName,
  delay,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  delay?: number;
}) {
  return (
    <ScrollReveal className={cn("scroll-mt-24 border-b border-border/70", className)} delay={delay}>
      <Container className="section-y">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="type-h2 mt-5 max-w-2xl">{title}</h2>
        <div className={cn("mt-10 lg:mt-12", contentClassName)}>{children}</div>
      </Container>
    </ScrollReveal>
  );
}

export function CaseStudyTemplate({ study }: CaseStudyTemplateProps) {
  const { framing, outcomes } = study;

  return (
    <>
      <ScrollReveal as="div" className="border-b border-border/70">
        <Container className="py-16 sm:py-20 md:py-24 lg:py-28">
          <Eyebrow>Case study</Eyebrow>
          <h1 className="type-h1 mt-6 max-w-[40rem]">{study.title}</h1>
          <p className="type-lead mt-7 max-w-2xl sm:text-xl sm:leading-relaxed">
            {study.intro}
          </p>
          <div className="type-nav mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 font-medium text-muted-foreground">
            <span>{study.year}</span>
            <span className="hidden h-3 w-px bg-border sm:block" aria-hidden />
            <span>{study.role}</span>
          </div>
          <ul className="mt-7 flex max-w-xl flex-wrap gap-ds-2">
            {study.tags.map((tag) => (
              <li key={tag} className="ds-tag">
                {tag}
              </li>
            ))}
          </ul>
        </Container>
      </ScrollReveal>

      <ScrollReveal className="scroll-mt-24 border-b border-border/70 bg-surface/30">
        <Container className="section-y">
          <Eyebrow>Problem</Eyebrow>
          <div className="mt-8 max-w-3xl border-l-2 border-foreground/15 pl-6 sm:mt-10 sm:pl-8 lg:pl-10">
            <h2 className="type-h2 max-w-none">What wasn&apos;t working</h2>
            <p className={cn(prose, "mt-6")}>{framing.problem}</p>
          </div>
        </Container>
      </ScrollReveal>

      <SectionShell eyebrow="Goals" title="What we aimed for">
        <ol className="max-w-3xl space-y-5">
          {framing.goals.map((goal, i) => (
            <li key={i} className="flex gap-ds-4 sm:gap-ds-6">
              <span className="ds-goal-index mt-0.5" aria-hidden>
                {i + 1}
              </span>
              <p className={cn(prose, "pt-0.5 text-foreground/90")}>{goal}</p>
            </li>
          ))}
        </ol>
      </SectionShell>

      <ScrollReveal className="scroll-mt-24 border-b border-border/70 bg-surface/25" delay={0.03}>
        <Container className="section-y">
          <Eyebrow>Contribution</Eyebrow>
          <h2 className="type-h2 mt-5 max-w-2xl">My role &amp; tools</h2>

          <div className="mt-10 grid gap-ds-12 lg:mt-14 lg:grid-cols-2 lg:gap-ds-16">
            <div>
              <h3 className="type-h3-label">My role</h3>
              <p className={cn(prose, "mt-4 max-w-xl")}>{framing.myRole}</p>
            </div>
            <div>
              <h3 className="type-h3-label">Tools used</h3>
              <ul className="mt-4 flex flex-wrap gap-ds-2">
                {framing.tools.map((tool) => (
                  <li key={tool} className="ds-pill">
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </ScrollReveal>

      <ScrollReveal className="scroll-mt-24 border-b border-border/70" delay={0.04}>
        <Container className="section-y">
          <Eyebrow>Process</Eyebrow>
          <h2 className="type-h2 mt-5 max-w-2xl">
            How we moved from insight to interface
          </h2>

          <div className="mt-12 space-y-16 sm:mt-14 sm:space-y-20 lg:space-y-24">
            <div className="grid gap-ds-6 lg:grid-cols-12 lg:gap-ds-12 lg:items-start">
              <div className="lg:col-span-4 lg:pt-0.5">
                <h3 className="type-h3">Research</h3>
              </div>
              <p className={cn(prose, "lg:col-span-8 max-w-3xl")}>
                {study.process.research}
              </p>
            </div>

            <div className="grid gap-ds-8 lg:grid-cols-12 lg:gap-ds-12 lg:items-start">
              <div className="lg:col-span-4 lg:pt-0.5">
                <h3 className="type-h3">Wireframes</h3>
              </div>
              <div className="space-y-8 lg:col-span-8">
                <p className={cn(prose, "max-w-3xl")}>{study.process.wireframes.body}</p>
                {study.process.wireframes.image ? (
                  <div className="relative aspect-[16/9] overflow-hidden ds-media-frame">
                    <Image
                      src={study.process.wireframes.image.src}
                      alt={study.process.wireframes.image.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className="object-cover"
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                    />
                  </div>
                ) : null}
              </div>
            </div>

            <div className="grid gap-ds-6 lg:grid-cols-12 lg:gap-ds-12 lg:items-start">
              <div className="lg:col-span-4 lg:pt-0.5">
                <h3 className="type-h3">Design</h3>
              </div>
              <p className={cn(prose, "lg:col-span-8 max-w-3xl")}>{study.process.design}</p>
            </div>
          </div>
        </Container>
      </ScrollReveal>

      <ScrollReveal className="scroll-mt-24 border-b border-border/70 bg-surface/35" delay={0.05}>
        <Container className="section-y">
          <Eyebrow>Results</Eyebrow>
          <h2 className="type-h2 mt-5 max-w-2xl">Key outcomes</h2>
          {outcomes.intro ? (
            <p className={cn(prose, "mt-6 max-w-2xl")}>{outcomes.intro}</p>
          ) : null}

          <ul className="mt-10 grid gap-ds-4 sm:mt-12 sm:grid-cols-2 sm:gap-ds-6 lg:grid-cols-3">
            {outcomes.highlights.map((item) => (
              <li key={item.title} className="ds-card flex flex-col p-ds-6">
                <span className="type-h3 text-[0.9375rem] leading-snug">{item.title}</span>
                <span className={cn("type-body", "mt-3 leading-relaxed")}>
                  {item.description}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </ScrollReveal>

      <ScrollReveal className="scroll-mt-24" delay={0.06}>
        <Container className="section-y">
          <Eyebrow>Solution</Eyebrow>
          <h2 className="type-h2 mt-5 max-w-2xl">What shipped</h2>
          <p className={cn(prose, "mt-8 max-w-3xl lg:mt-10")}>{study.finalSolution.body}</p>

          <div className="mt-12 grid gap-ds-8 sm:grid-cols-2 sm:gap-ds-8 lg:mt-16 lg:gap-ds-10">
            {study.finalSolution.images.map((img) => (
              <div key={img.src} className="relative aspect-[4/3] overflow-hidden ds-media-frame">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                />
              </div>
            ))}
          </div>
        </Container>
      </ScrollReveal>
    </>
  );
}
