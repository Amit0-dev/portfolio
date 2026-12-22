import { ArrowUpRightIcon } from "@/src/components/ui/ArrowUpRightIcon";
import { ProjectLinks } from "@/src/components/ui/ProjectLinks";
import { ProjectStatusBadge } from "@/src/components/ui/ProjectStatusBadge";
import { SmartLink } from "@/src/components/ui/SmartLink";
import type { ProjectMetadata } from "@/src/types/portfolio";

interface ProjectCardProps {
  project: ProjectMetadata;
  href?: string;
}

/**
 * Dedicated standalone card for rendering a project in the Projects section.
 */
export function ProjectCard({ project, href }: ProjectCardProps) {
  const targetHref = href ?? `/projects/${project.slug}`;

  const titleContent = (
    <h3 className="inline-flex items-center gap-1 text-sm font-semibold text-headline">
      <span>{project.title}</span>
      {targetHref && (
        <ArrowUpRightIcon className="size-3.5 text-muted group-hover:text-headline" />
      )}
    </h3>
  );

  return (
    <article className="space-y-2">
      <div className="flex flex-wrap items-center gap-2.5">
        {targetHref ? (
          <SmartLink
            href={targetHref}
            className="group inline-flex items-center transition-opacity hover:opacity-80"
          >
            {titleContent}
          </SmartLink>
        ) : (
          titleContent
        )}

        {project.status && <ProjectStatusBadge status={project.status} />}
      </div>

      <p className="text-sm leading-relaxed text-muted">
        {project.description}
      </p>

      {project.tags.length > 0 && (
        <p className="pt-0.5 font-mono text-xs text-subtle">
          {project.tags.join(" \u00b7 ")}
        </p>
      )}

      <ProjectLinks
        title={project.title}
        githubUrl={project.githubUrl}
        liveUrl={project.liveUrl}
        isHosted={project.isHosted}
        className="pt-1"
      />
    </article>
  );
}
