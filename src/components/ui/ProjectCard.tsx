import { ArrowUpRightIcon } from "@/src/components/ui/ArrowUpRightIcon";
import { SmartLink } from "@/src/components/ui/SmartLink";
import type { ProjectItem } from "@/src/types/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
}

/**
 * Dedicated standalone card for rendering a project in the Projects section.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  const targetHref = project.href ?? project.liveUrl ?? project.repoUrl;

  const titleContent = (
    <h3 className="inline-flex items-center gap-1 text-sm font-semibold text-headline">
      <span>{project.title}</span>
      {targetHref && (
        <ArrowUpRightIcon className="size-3.5 text-muted group-hover:text-headline" />
      )}
    </h3>
  );

  return (
    <article className="space-y-1">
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

      <p className="text-sm leading-relaxed text-muted">
        {project.description}
      </p>

      {project.tags && project.tags.length > 0 && (
        <p className="pt-0.5 font-mono text-xs text-subtle">
          {project.tags.join(" \u00b7 ")}
        </p>
      )}
    </article>
  );
}
