import { projects } from "./projects";
import type { CaseStudy, Project, ProjectListItem } from "./types";

export type {
  CaseStudy,
  Project,
  ProjectFinalSolution,
  ProjectFraming,
  ProjectListItem,
  ProjectOutcomeHighlight,
  ProjectOutcomes,
  ProjectProcess,
  ProjectSections,
} from "./types";
export { projects };

export function getProjects(): Project[] {
  return projects;
}

export function getProjectListItems(): ProjectListItem[] {
  return projects.map(toProjectListItem);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllSlugs(): string[] {
  return projects.map((p) => p.slug);
}

export function toProjectListItem(project: Project): ProjectListItem {
  const { slug, title, description, thumbnail, year, role, tags } = project;
  return { slug, title, description, thumbnail, year, role, tags };
}

export function getMetaDescription(project: Project): string {
  return project.metaDescription ?? project.description;
}

/** Maps stored `Project` into the shape expected by `CaseStudyTemplate` */
export function toCaseStudy(project: Project): CaseStudy {
  return {
    ...toProjectListItem(project),
    intro: project.sections.intro,
    framing: project.sections.framing,
    outcomes: project.sections.outcomes,
    process: project.sections.process,
    finalSolution: project.sections.finalSolution,
  };
}
