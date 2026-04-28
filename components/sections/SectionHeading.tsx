import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
};

/**
 * Section title stack: eyebrow → h2 → optional intro (calmer `type-body` for scan-first grids).
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("flex max-w-2xl flex-col gap-ds-5", className)}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="type-h2 max-w-2xl">
        {title}
      </h2>
      {description ? (
        <p className="type-body max-w-xl leading-relaxed">{description}</p>
      ) : null}
    </div>
  );
}
