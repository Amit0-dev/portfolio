import { notFound } from "next/navigation";
import { MdxContent } from "@/src/components/mdx/MdxContent";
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
  const coverImage = project.coverImage?.trim();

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

      {coverImage && (
        <div className="mt-6 overflow-hidden rounded-lg border border-border bg-surface">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={coverImage}
            alt={`${project.title} cover image`}
            className="aspect-video w-full object-cover"
          />
        </div>
      )}

      {content && (
        <div className="mt-8 border-t border-border pt-6">
          <MdxContent source={content} />
        </div>
      )}
    </>
  );
}
