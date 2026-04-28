import { StaggerItem } from "@/components/motion/Stagger";
import type { ProjectListItem } from "@/data";
import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
  project: ProjectListItem;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const meta = `${project.year} · ${project.role}`;

  return (
    <StaggerItem className="h-full">
      <article className="h-full">
        <Link
          href={`/projects/${project.slug}`}
          aria-label={`${project.title}: view case study`}
          className="ds-card group flex h-full flex-col overflow-hidden transition-[box-shadow,border-color,transform] duration-[var(--ds-duration-slower)] ease-[var(--ds-ease-smooth)] hover:-translate-y-0.5 hover:border-border hover:shadow-md hover:shadow-foreground/[0.06] active:translate-y-0 active:scale-[0.995] motion-reduce:transition-colors motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-muted">
            <Image
              src={project.thumbnail.src}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="object-cover transition-transform duration-[var(--ds-duration-slower)] ease-[var(--ds-ease-smooth)] will-change-transform group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              loading="lazy"
              decoding="async"
              fetchPriority="low"
            />

            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/72 via-black/15 to-transparent opacity-[0.97] transition-[opacity,background-color] duration-[var(--ds-duration-slower)] ease-[var(--ds-ease-smooth)] group-hover:from-black/76 group-hover:opacity-100 motion-reduce:transition-none"
              aria-hidden
            />

            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end gap-ds-3 px-ds-6 pb-6 pt-16 sm:px-7 sm:pb-7">
              <p className="type-project-meta translate-y-px transition-transform duration-[var(--ds-duration-slow)] ease-[var(--ds-ease-smooth)] group-hover:translate-y-0">
                {meta}
              </p>
              <div className="flex items-end justify-between gap-ds-3">
                <h3 className="type-h4 min-w-0 flex-1 text-balance !text-white">
                  {project.title}
                </h3>
                <span
                  className="shrink-0 translate-x-1 translate-y-px text-sm font-medium text-white/70 opacity-0 transition-[opacity,transform] duration-[var(--ds-duration-slower)] ease-[var(--ds-ease-smooth)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none"
                  aria-hidden
                >
                  →
                </span>
              </div>
              <p
                className="type-nav text-[0.8125rem] font-medium tracking-wide text-white/80 opacity-0 translate-y-1.5 transition-[opacity,transform] duration-[var(--ds-duration-slower)] ease-[var(--ds-ease-smooth)] group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none"
                aria-hidden
              >
                View case study
              </p>
            </div>
          </div>

          <div className="flex flex-1 flex-col border-t border-border/60 px-ds-6 py-5 sm:px-7 sm:py-6">
            <p className="type-body line-clamp-2 leading-relaxed transition-colors duration-[var(--ds-duration-slow)] ease-[var(--ds-ease-smooth)] group-hover:text-muted-foreground/90">
              {project.description}
            </p>
          </div>
        </Link>
      </article>
    </StaggerItem>
  );
}
