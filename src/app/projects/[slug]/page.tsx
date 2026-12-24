import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/src/components/layout/Container";
import { BackLink } from "@/src/components/ui/BackLink";
import { heroContent } from "@/src/data/portfolio";
import { getContent, getMetadata } from "@/src/lib/github";
import { ProjectDetails } from "./project-details";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = (await getMetadata("projects")) ?? [];
  if (projects.length === 0) {
    // Cache Components requires at least one param; underscores skip GitHub fetch.
    return [{ slug: "__placeholder__" }];
  }
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getContent({ slug, type: "projects" });

  if (!project) {
    const title = "Not Found";
    const description = "The requested project could not be found.";
    const fullTitle = `${title} | ${heroContent.name}`;

    return {
      title,
      description,
      openGraph: {
        type: "website",
        siteName: heroContent.name,
        title: fullTitle,
        description,
      },
      twitter: {
        card: "summary",
        title: fullTitle,
        description,
      },
    };
  }

  const { title, description, tags, coverImage } = project.metadata;
  const fullTitle = `${title} | ${heroContent.name}`;
  const image = coverImage?.trim() || undefined;

  return {
    title,
    description,
    ...(tags.length > 0 ? { keywords: tags } : {}),
    openGraph: {
      type: "article",
      siteName: heroContent.name,
      title: fullTitle,
      description,
      ...(tags.length > 0 ? { tags } : {}),
      ...(image ? { images: [image] } : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: fullTitle,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

function ProjectDetailsSkeleton() {
  return (
    <div className="mt-6 animate-pulse space-y-4" aria-hidden="true">
      <div className="h-8 w-48 rounded bg-surface" />
      <div className="h-4 w-full max-w-md rounded bg-surface" />
      <div className="h-3 w-40 rounded bg-surface" />
    </div>
  );
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  return (
    <Container className="pt-2 pb-24">
      <BackLink href="/projects" label="Back to Projects" />
      <Suspense fallback={<ProjectDetailsSkeleton />}>
        <ProjectDetails params={params} />
      </Suspense>
    </Container>
  );
}
