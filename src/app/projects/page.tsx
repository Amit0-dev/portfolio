import type { Metadata } from "next";
import { Container } from "@/src/components/layout/Container";
import { BackLink } from "@/src/components/ui/BackLink";
import { ProjectCard } from "@/src/components/ui/ProjectCard";
import { getMetadata } from "@/src/lib/github";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects I've worked on.",
};

export default async function ProjectsPage() {
  const projectMetadata = (await getMetadata("projects")) ?? [];

  return (
    <Container className="pt-2 pb-24">
      <BackLink href="/" label="Back" />

      <h1 className="mt-2 text-xl font-semibold text-headline sm:text-2xl">
        Projects
      </h1>

      <div className="mt-8 space-y-5">
        {projectMetadata.length > 0 ? (
          projectMetadata.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              href={`/projects/${project.slug}`}
            />
          ))
        ) : (
          <p className="text-sm text-muted">Nothing published yet.</p>
        )}
      </div>
    </Container>
  );
}
