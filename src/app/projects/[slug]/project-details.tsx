import { evaluate } from "@mdx-js/mdx";
import { notFound } from "next/navigation";
import * as runtime from "react/jsx-runtime";
import { mdxComponents } from "@/src/components/mdx/mdx-components";
import { ProjectLinks } from "@/src/components/ui/ProjectLinks";
import { ProjectStatusBadge } from "@/src/components/ui/ProjectStatusBadge";
import { getContent } from "@/src/lib/github";

export async function ProjectDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectContent = await getContent({ slug, type: "projects" });

  if (!projectContent) {
    notFound();
  }

  const { metadata: project, content } = projectContent;

  const Content = content
    ? (
        await evaluate(content, {
          ...runtime,
          baseUrl: import.meta.url,
        })
      ).default
    : null;

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-semibold tracking-tight text-headline sm:text-3xl">
          {project.title}
        </h1>
        <ProjectStatusBadge status={project.status} />
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted">
        {project.description}
      </p>

      {project.tags.length > 0 && (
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

      {Content && (
        <div className="mt-8 border-t border-border pt-6">
          <Content components={mdxComponents} />
        </div>
      )}
    </>
  );
}
