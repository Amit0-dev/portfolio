import { notFound } from "next/navigation";
import { ProjectLinks } from "@/src/components/ui/ProjectLinks";
import { ProjectStatusBadge } from "@/src/components/ui/ProjectStatusBadge";
import { projectsSectionContent } from "@/src/data/portfolio";

export function getProject(id: string) {
  return projectsSectionContent.items.find((project) => project.id === id);
}

export async function ProjectDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProject(id);

  if (!project) {
    notFound();
  }

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-semibold tracking-tight text-headline sm:text-3xl">
          {project.title}
        </h1>
        {project.status && <ProjectStatusBadge status={project.status} />}
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted">
        {project.description}
      </p>

      {project.tags && project.tags.length > 0 && (
        <p className="mt-4 font-mono text-xs text-subtle">
          {project.tags.join(" \u00b7 ")}
        </p>
      )}

      <ProjectLinks
        title={project.title}
        githubUrl={project.githubUrl}
        liveUrl={project.liveUrl}
        isHosted={project.isHosted}
        className="mt-5"
      />
    </>
  );
}
