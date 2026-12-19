import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/src/components/layout/Container";
import { BackLink } from "@/src/components/ui/BackLink";
import { projectsSectionContent } from "@/src/data/portfolio";
import { getProject, ProjectDetails } from "./project-details";

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return projectsSectionContent.items.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = getProject(id);

  if (!project) {
    return { title: "Not Found | Amit Pal" };
  }

  return {
    title: `${project.title} | Amit Pal`,
    description: project.description,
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
      <BackLink href="/projects" label="All projects" />
      <Suspense fallback={<ProjectDetailsSkeleton />}>
        <ProjectDetails params={params} />
      </Suspense>
    </Container>
  );
}
