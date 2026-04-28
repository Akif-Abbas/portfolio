"use client";

import { Section } from "@/components/layout/Section";
import { FadeIn } from "@/components/motion/FadeIn";
import { Eyebrow } from "@/components/ui/Eyebrow";

const email = "hello@example.com";
const linkedInUrl = "https://www.linkedin.com";

export function Contact() {
  return (
    <Section
      id="contact"
      spacing="default"
      className="scroll-mt-24 border-t border-border/70"
    >
      <FadeIn>
        <div className="mx-auto flex max-w-lg flex-col items-center gap-ds-10 text-center lg:max-w-xl">
          <div className="flex flex-col gap-ds-5">
            <Eyebrow className="text-center">Contact</Eyebrow>
            <h2 className="type-h2-emphasis max-w-none text-balance">
              Let&apos;s work together
            </h2>
            <p className="type-body-lg mx-auto max-w-md leading-relaxed">
              Have a project in mind? Send a note. I&apos;d like to hear what
              you&apos;re building.
            </p>
          </div>

          <div className="flex flex-col items-center gap-ds-6">
            <a
              href={`mailto:${email}`}
              className="type-link underline decoration-border/90 underline-offset-[6px] transition-[color,decoration-color] duration-300 hover:decoration-foreground sm:text-lg"
            >
              {email}
            </a>
            <a
              href={linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="type-body font-medium text-muted-foreground underline decoration-transparent underline-offset-[6px] transition-[color,decoration-color] duration-300 hover:text-foreground hover:decoration-border"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
