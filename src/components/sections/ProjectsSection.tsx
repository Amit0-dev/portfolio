import { ProjectCard } from "@/src/components/ui/ProjectCard";
import { Section } from "@/src/components/ui/Section";
import { ShowMoreLink } from "@/src/components/ui/ShowMoreLink";
import type { ProjectMetadata } from "@/src/types/portfolio";

const MAX_VISIBLE_PROJECTS = 2;

interface ProjectsSectionProps {
  items: ProjectMetadata[] | null;
}

/**
 * Displays up to two projects on the home page with a link to all projects.
 */
export function ProjectsSection({ items }: ProjectsSectionProps) {
  const safeItems = items ?? [];
  const visibleProjects = safeItems.slice(0, MAX_VISIBLE_PROJECTS);
  const hasMore = safeItems.length > MAX_VISIBLE_PROJECTS;

  return (
    <Section id="projects" title="Projects">
      {visibleProjects.length > 0 ? (
        <div className="space-y-6">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted">Nothing published yet.</p>
      )}

      {hasMore && <ShowMoreLink href="/projects" />}
    </Section>
  );
}
