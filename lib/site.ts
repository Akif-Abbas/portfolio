/**
 * Set `NEXT_PUBLIC_SITE_URL` in production (e.g. `https://yourdomain.com`)
 * so Open Graph, canonical URLs, and sitemap use absolute links.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl}${normalized}`;
}

export const siteConfig = {
  name: "Studio",
  /** Shown when `metadata.title` is a string without template */
  defaultTitle: "Studio | UX/UI Portfolio",
  defaultDescription:
    "UX and UI for real products: research, interfaces, and how they ship.",
  locale: "en_US",
} as const;
