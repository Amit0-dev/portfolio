import type { Metadata } from "next";
import { Container } from "@/src/components/layout/Container";
import { BackLink } from "@/src/components/ui/BackLink";
import { ProjectCard } from "@/src/components/ui/ProjectCard";
import { projectsSectionContent } from "@/src/data/portfolio";

export const metadata: Metadata = {
  title: "Projects | Amit Pal",
  description: "Projects built by Amit Pal.",
};

export default function ProjectsPage() {
  return (
    <Container className="pt-2 pb-24">
      <BackLink href="/" label="Back" />

      <h1 className="mt-6 text-2xl font-semibold tracking-tight text-headline sm:text-3xl">
        {projectsSectionContent.title}
      </h1>

      <div className="mt-8 space-y-6">
        {projectsSectionContent.items.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            href={`/projects/${project.id}`}
          />
        ))}
      </div>
    </Container>
  );
}
