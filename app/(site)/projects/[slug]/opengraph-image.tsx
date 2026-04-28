import { getMetaDescription, getProjectBySlug } from "@/data";
import { siteConfig } from "@/lib/site";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export const alt = "Case study preview";

type Props = { params: Promise<{ slug: string }> };

export default async function ProjectOpenGraphImage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#f9f9f8",
            color: "#0f0f0f",
            fontSize: 48,
            fontFamily: "system-ui, sans-serif",
          }}
        >
          Project
        </div>
      ),
      { ...size },
    );
  }

  const description = getMetaDescription(project);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#f9f9f8",
          color: "#0f0f0f",
          fontFamily:
            'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
        }}
      >
        <p
          style={{
            fontSize: 20,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#65656a",
            margin: 0,
            marginBottom: 20,
          }}
        >
          Case study · {siteConfig.name}
        </p>
        <h1
          style={{
            fontSize: 56,
            fontWeight: 600,
            lineHeight: 1.12,
            letterSpacing: "-0.03em",
            margin: 0,
            maxWidth: 1000,
          }}
        >
          {project.title}
        </h1>
        <p
          style={{
            fontSize: 26,
            lineHeight: 1.5,
            color: "#65656a",
            margin: 0,
            marginTop: 28,
            maxWidth: 920,
          }}
        >
          {description}
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            marginTop: 40,
          }}
        >
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: 16,
                padding: "10px 18px",
                borderRadius: 999,
                border: "1px solid #e8e8e5",
                color: "#65656a",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
