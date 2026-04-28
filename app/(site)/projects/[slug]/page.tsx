import { CaseStudyPage } from "@/components/case-study/CaseStudyPage";
import {
  getAllSlugs,
  getMetaDescription,
  getProjectBySlug,
  toCaseStudy,
} from "@/data";
import { absoluteUrl, siteConfig } from "@/lib/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project" };
  }

  const title = project.title;
  const description = getMetaDescription(project);
  const url = absoluteUrl(`/projects/${slug}`);

  return {
    title,
    description,
    openGraph: {
      type: "article",
      locale: siteConfig.locale,
      url,
      siteName: siteConfig.name,
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [
        {
          url: absoluteUrl(`/projects/${slug}/opengraph-image`),
          width: 1200,
          height: 630,
          alt: `${title}, case study`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
    },
    alternates: {
      canonical: url,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  return <CaseStudyPage study={toCaseStudy(project)} />;
}
