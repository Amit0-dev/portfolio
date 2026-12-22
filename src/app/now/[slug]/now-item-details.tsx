import { evaluate } from "@mdx-js/mdx";
import { notFound } from "next/navigation";
import * as runtime from "react/jsx-runtime";
import { mdxComponents } from "@/src/components/mdx/mdx-components";
import { NowStatusBadge } from "@/src/components/ui/NowStatusBadge";
import { getContent } from "@/src/lib/github";

export async function NowItemDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const post = await getContent({ slug, type: "now" });

  if (!post) {
    notFound();
  }

  const Content = post.content
    ? (
        await evaluate(post.content, {
          ...runtime,
          baseUrl: import.meta.url,
        })
      ).default
    : null;

  return (
    <article>
      <header className="mb-8">
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold tracking-tight text-headline sm:text-3xl">
            {post.metadata.title}
          </h1>
          <NowStatusBadge status={post.metadata.status} />
        </div>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          {post.metadata.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs text-subtle">
          <time dateTime={post.metadata.date}>{post.metadata.date}</time>
          {post.metadata.tags.length > 0 && (
            <>
              <span aria-hidden="true">&middot;</span>
              <span>{post.metadata.tags.join(" \u00b7 ")}</span>
            </>
          )}
        </div>
      </header>

      {Content && (
        <div className="border-t border-border pt-6">
          <Content components={mdxComponents} />
        </div>
      )}
    </article>
  );
}
