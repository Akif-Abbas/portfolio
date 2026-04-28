"use client";

import { ProjectCard } from "@/components/projects/ProjectCard";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Stagger } from "@/components/motion/Stagger";
import { AmbientField } from "@/components/ui/AmbientField";
import type { ProjectListItem } from "@/data";

type ProjectGridProps = {
  projects: ProjectListItem[];
};

export function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <Section
      id="projects"
      spacing="default"
      className="scroll-mt-24 border-t border-border/70 bg-surface/50"
      bleedBackground={
        <AmbientField
          intensity="low"
          tone="default"
          className="z-0"
          animated
        />
      }
    >
      <div className="flex flex-col gap-ds-12 lg:gap-ds-16">
        <SectionHeading
          eyebrow="Work"
          title="Case studies"
          description="Product UX and UI: research, flows, shipped interfaces."
        />
        <Stagger className="grid grid-cols-1 gap-ds-10 sm:grid-cols-2 sm:gap-ds-8 lg:grid-cols-3 lg:gap-ds-12">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
