import { Suspense } from "react";
import { Container } from "@/src/components/layout/Container";
import { BackLink } from "@/src/components/ui/BackLink";
import { ProjectDetails } from "./project-details";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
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
