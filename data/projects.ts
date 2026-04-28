import type { Project } from "./types";

/**
 * All portfolio projects. Add entries here to update the grid and routes.
 * Each `slug` maps to `/projects/[slug]`.
 */
export const projects: Project[] = [
  {
    slug: "lumen-finance",
    title: "Lumen Finance",
    description: "Clarity-first banking for busy professionals",
    metaDescription:
      "Redesign focused on trust, speed, and making everyday money tasks easier to follow.",
    year: "2025",
    role: "Product design · UX research",
    tags: ["Fintech", "Mobile", "Design system"],
    thumbnail: {
      src: "/images/projects/lumen.svg",
      alt: "Lumen Finance app mockup placeholder",
    },
    sections: {
      intro:
        "Lumen needed to feel fast and safe without burying new customers in steps. This write-up covers how we rebuilt onboarding around trust, plain language, and recovery paths instead of stacking more screens.",
      framing: {
        problem:
          "Verification was the drop-off: people quit right after KYC. In interviews they were fine with security; they just did not see how each step tied to the product. We had tuned for compliance first and explanation second, so the flow read like an audit, not onboarding.",
        goals: [
          "Make the reason for each verification step obvious before asking for sensitive data.",
          "Remove dead ends: every error state shows a next step or a clear way to reach a person.",
          "Lower perceived risk with pacing and progressive disclosure, without hiding real requirements.",
          "Ship a small pattern library engineering could reuse in money movement flows.",
        ],
        myRole:
          "End-to-end product design: aligning with stakeholders, journey maps, moderated research, IA and wireflows, high-fidelity UI, prototypes for edge cases, and handoff with notes on accessibility and motion. I sat with engineering through QA and launch.",
        tools: ["Figma", "Maze", "Principle", "Notion"],
      },
      outcomes: {
        intro:
          "We watched onboarding completion, time to first transfer, and support volume tied to identity flows.",
        highlights: [
          {
            title: "Onboarding completion",
            description: "+28% completion after the new verification flow shipped.",
          },
          {
            title: "Time to first transfer",
            description: "−41% median time from account open to first successful transfer.",
          },
          {
            title: "KYC-related support tickets",
            description: "−19% in the first quarter post-launch.",
          },
        ],
      },
      process: {
        research:
          "Twelve interviews and five moderated usability rounds on how people think about moving money and risk. We lined that up with support tickets to rank failure states and wording that actually calmed people down.",
        wireframes: {
          body: "Low-fidelity flows pushed one main decision per screen, clear checkpoints, and recovery without traps. We iterated in wireframes the team could build from before visual polish.",
          image: {
            src: "/images/projects/lumen-panel.svg",
            alt: "Placeholder diagram for verification and onboarding flow",
          },
        },
        design:
          "UI used a calm type hierarchy, color only where it mattered, and components that held up on small screens. Motion was there for feedback, not decoration.",
      },
      finalSolution: {
        body: "What shipped treated verification like a short guided story: people always knew where they were, what was next, and how to fix a mistake. The same patterns carried into transfers and limits so the app felt consistent when things got stressful, not only during signup.",
        images: [
          {
            src: "/images/projects/lumen-gallery-1.svg",
            alt: "Final UI placeholder screen one",
          },
          {
            src: "/images/projects/lumen-gallery-2.svg",
            alt: "Final UI placeholder screen two",
          },
          {
            src: "/images/projects/lumen-gallery-3.svg",
            alt: "Final UI placeholder screen three",
          },
        ],
      },
    },
  },
  {
    slug: "northwind-health",
    title: "Northwind Health",
    description: "Care navigation that respects patient context",
    metaDescription:
      "Patient portal work that keeps clinical accuracy while using plain language and meeting WCAG AA.",
    year: "2024",
    role: "UX/UI · Service mapping",
    tags: ["Healthcare", "Web", "Accessibility"],
    thumbnail: {
      src: "/images/projects/northwind.svg",
      alt: "Northwind Health portal placeholder",
    },
    sections: {
      intro:
        "Patients often left visits unsure what to do next. Northwind wanted a portal that respected fatigue, accessibility, and care that happens outside the clinic.",
      framing: {
        problem:
          "The portal followed internal org structure, not patient tasks. The right info was in there, but heavy copy and department labels hid it. People kept calling the desk with the same questions about timing, insurance, and who to contact.",
        goals: [
          "Rebuild the home experience around “what do I do next?” after a visit or message.",
          "Hit WCAG AA for contrast, focus order, and form errors without watering down clinical facts.",
          "Give each main task one obvious action per screen so choices do not stack up.",
          "Document patterns so clinical and content teams could extend things without breaking consistency.",
        ],
        myRole:
          "UX and UI from discovery through build: service blueprinting with operations, workshops with clinical staff, usability tests with patients and caregivers, responsive UI, and accessibility notes for engineering.",
        tools: ["Figma", "Miro", "Stark", "UserTesting"],
      },
      outcomes: {
        intro:
          "We tracked navigation-related support load and how confident people felt after releases.",
        highlights: [
          {
            title: "Navigation support calls",
            description: "Noticeable drop in “where do I find…?” calls within two release cycles.",
          },
          {
            title: "Task confidence",
            description: "Follow-up surveys showed more people saying next steps were clear.",
          },
          {
            title: "Accessibility",
            description: "AA contrast and keyboard paths checked in QA, with component states written down.",
          },
        ],
      },
      process: {
        research:
          "We watched front-desk and phone workflows, read call transcripts, and ran task tests with patients and caregivers. Recurring themes were order of steps, vocabulary, and whether “official” next steps felt believable.",
        wireframes: {
          body: "Wireframes tried a task-first home: timelines after visits, plain labels, and a steady path to a real person. Each view aimed for a single primary action.",
          image: {
            src: "/images/projects/northwind-panel.svg",
            alt: "Placeholder wireframe for portal layout",
          },
        },
        design:
          "Visual work favored quick scanning, AA contrast, and patterns that worked with assistive tech. States, errors, and tone were written down so new services did not drift.",
      },
      finalSolution: {
        body: "The updated portal centers on what to do next, in everyday language. Timelines, contacts, and paperwork sit together by task instead of by department, closer to how people actually move through care.",
        images: [
          {
            src: "/images/projects/northwind-gallery-1.svg",
            alt: "Final portal UI placeholder one",
          },
          {
            src: "/images/projects/northwind-gallery-2.svg",
            alt: "Final portal UI placeholder two",
          },
        ],
      },
    },
  },
];
