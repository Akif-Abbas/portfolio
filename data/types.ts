export type ProjectThumbnail = {
  src: string;
  alt: string;
};

/** Framing: problem, intent, and how you contributed */
export type ProjectFraming = {
  /** Core UX/business problem (why the work happened) */
  problem: string;
  /** Design or product goals (measurable or qualitative) */
  goals: string[];
  /** Your responsibilities and collaboration model */
  myRole: string;
  tools: string[];
};

export type ProjectOutcomeHighlight = {
  title: string;
  description: string;
};

export type ProjectOutcomes = {
  /** Optional line setting up results */
  intro?: string;
  highlights: ProjectOutcomeHighlight[];
};

export type ProjectProcess = {
  research: string;
  wireframes: {
    body: string;
    image?: ProjectThumbnail;
  };
  design: string;
};

export type ProjectFinalSolution = {
  body: string;
  images: ProjectThumbnail[];
};

/** Long-form content rendered on the case study template */
export type ProjectSections = {
  intro: string;
  framing: ProjectFraming;
  outcomes: ProjectOutcomes;
  process: ProjectProcess;
  finalSolution: ProjectFinalSolution;
};

/**
 * Single source of truth for a portfolio project.
 * Use `getProjectListItems()` for the grid; `toCaseStudy()` for the detail page.
 */
export type Project = {
  slug: string;
  title: string;
  /** Short summary for project cards */
  description: string;
  /** Optional longer copy for `<meta name="description">` (defaults to `description`) */
  metaDescription?: string;
  thumbnail: ProjectThumbnail;
  year: string;
  /** Short line for hero meta (e.g. discipline); detail lives in `sections.framing.myRole` */
  role: string;
  tags: string[];
  sections: ProjectSections;
};

/** Shape passed to `ProjectGrid` / `ProjectCard` */
export type ProjectListItem = Pick<
  Project,
  "slug" | "title" | "description" | "thumbnail" | "year" | "role" | "tags"
>;

/** Flattened model for `CaseStudyTemplate` */
export type CaseStudy = ProjectListItem & {
  intro: string;
  framing: ProjectFraming;
  outcomes: ProjectOutcomes;
  process: ProjectProcess;
  finalSolution: ProjectFinalSolution;
};
