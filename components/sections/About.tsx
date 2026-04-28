"use client";

import { Section } from "@/components/layout/Section";
import { FadeIn } from "@/components/motion/FadeIn";
import { Eyebrow } from "@/components/ui/Eyebrow";
import Image from "next/image";

const copy =
  "I'm a UX/UI designer. I care about what people should do next, about doing strong work inside real limits, and about trimming noise from both process and screens. I work with product and engineering to ship work that looks simple and still holds up day to day.";

export function About() {
  return (
    <Section
      id="about"
      spacing="default"
      className="scroll-mt-24 border-t border-border/70"
    >
      <div className="flex flex-col gap-ds-10">
        <Eyebrow>About</Eyebrow>

        <div className="grid items-center gap-ds-12 lg:grid-cols-12 lg:gap-ds-16">
          <FadeIn className="lg:col-span-5">
            <div className="relative mx-auto aspect-square w-full max-w-[22rem] overflow-hidden ds-media-frame lg:mx-0 lg:max-w-none">
              <Image
                src="/images/profile.svg"
                alt="Portrait"
                fill
                sizes="(max-width: 1024px) 22rem, 38vw"
                className="object-cover"
                loading="lazy"
                decoding="async"
                fetchPriority="low"
              />
            </div>
          </FadeIn>

          <FadeIn className="lg:col-span-7" delay={0.08}>
            <div className="flex max-w-xl flex-col gap-ds-6 lg:max-w-[34rem]">
              <h2 className="type-h2 text-balance">
                Design that stays clear, inventive, and lean.
              </h2>
              <p className="type-body-lg leading-relaxed">{copy}</p>
            </div>
          </FadeIn>
        </div>
      </div>
    </Section>
  );
}
