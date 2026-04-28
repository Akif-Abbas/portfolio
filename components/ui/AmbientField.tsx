import { cn } from "@/lib/utils";

export type AmbientFieldProps = {
  className?: string;
  /** Lower contrast wash for dense layouts */
  intensity?: "low" | "medium";
  /**
   * When false, shows a static gradient (no drift).
   * Motion still respects `prefers-reduced-motion` in CSS.
   */
  animated?: boolean;
  /**
   * `hero`: same blend as legacy hero wash (multiply / screen in dark).
   * `default`: no blend — use on tinted section backgrounds (e.g. surface).
   */
  tone?: "default" | "hero";
};

/**
 * Minimal token-driven backdrop: two soft radial washes with optional slow drift.
 * Motion uses `--ds-ease-ambient` + multi-stop `ui-ambient-drift` for smooth looping.
 * CSS-only. Parent should be `relative` (and often `overflow-hidden` for full-bleed sections).
 */
export function AmbientField({
  className,
  intensity = "medium",
  animated = true,
  tone = "default",
}: AmbientFieldProps) {
  return (
    <div aria-hidden className={cn("ui-ambient", className)}>
      <div
        className={cn(
          "ui-ambient-glow",
          intensity === "low" && "ui-ambient-glow--low",
          tone === "hero" && "ui-ambient-glow--hero",
          !animated && "ui-ambient-glow--static",
        )}
      />
    </div>
  );
}
