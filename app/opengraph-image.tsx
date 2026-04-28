import { absoluteUrl, siteConfig } from "@/lib/site";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";

export const alt = `${siteConfig.name}, UX/UI portfolio`;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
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
            fontSize: 22,
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: "#65656a",
            margin: 0,
            marginBottom: 24,
          }}
        >
          Portfolio
        </p>
        <h1
          style={{
            fontSize: 64,
            fontWeight: 600,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            margin: 0,
            maxWidth: 900,
          }}
        >
          {siteConfig.name}
        </h1>
        <p
          style={{
            fontSize: 28,
            lineHeight: 1.45,
            color: "#65656a",
            margin: 0,
            marginTop: 32,
            maxWidth: 780,
          }}
        >
          {siteConfig.defaultDescription}
        </p>
        <p
          style={{
            position: "absolute",
            bottom: 56,
            left: 80,
            fontSize: 20,
            color: "#a1a1a8",
            margin: 0,
          }}
        >
          {absoluteUrl("/").replace(/^https?:\/\//, "")}
        </p>
      </div>
    ),
    { ...size },
  );
}
