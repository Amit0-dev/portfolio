import { ProjectCard } from "@/src/components/ui/ProjectCard";
import { Section } from "@/src/components/ui/Section";
import { ShowMoreLink } from "@/src/components/ui/ShowMoreLink";
import type { ProjectsSectionContent } from "@/src/types/portfolio";

const MAX_VISIBLE_PROJECTS = 2;

interface ProjectsSectionProps {
  content: ProjectsSectionContent;
}

/**
 * Displays up to two projects on the home page with a link to all projects.
 */
export function ProjectsSection({ content }: ProjectsSectionProps) {
  const visibleProjects = content.items.slice(0, MAX_VISIBLE_PROJECTS);
  const hasMore = content.items.length > MAX_VISIBLE_PROJECTS;

  return (
    <Section id={content.id} title={content.title}>
      <div className="space-y-6">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {hasMore && <ShowMoreLink href="/projects" />}
    </Section>
  );
}
