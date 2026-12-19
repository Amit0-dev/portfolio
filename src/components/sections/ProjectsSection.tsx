import { ProjectCard } from "@/src/components/ui/ProjectCard";
import { Section } from "@/src/components/ui/Section";
import type { ProjectsSectionContent } from "@/src/types/portfolio";

interface ProjectsSectionProps {
  content: ProjectsSectionContent;
}

/**
 * Dedicated Projects section rendering each project via ProjectCard.
 */
export function ProjectsSection({ content }: ProjectsSectionProps) {
  return (
    <Section id={content.id} title={content.title}>
      <div className="space-y-6">
        {content.items.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}
