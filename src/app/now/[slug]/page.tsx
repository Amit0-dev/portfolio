import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/src/components/layout/Container";
import { BackLink } from "@/src/components/ui/BackLink";
import { heroContent } from "@/src/data/portfolio";
import { getContent, getMetadata } from "@/src/lib/github";
import { NowItemDetails } from "./now-item-details";

interface NowItemPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const items = (await getMetadata("now")) ?? [];
  if (items.length === 0) {
    // Cache Components requires at least one param; underscores skip GitHub fetch.
    return [{ slug: "__placeholder__" }];
  }
  return items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: NowItemPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getContent({ slug, type: "now" });

  if (!post) {
    const title = "Not Found";
    const description = "The requested item could not be found.";
    const fullTitle = `${title} | ${heroContent.name}`;

    return {
      title,
      description,
      openGraph: {
        type: "website",
        siteName: heroContent.name,
        title: fullTitle,
        description,
      },
      twitter: {
        card: "summary",
        title: fullTitle,
        description,
      },
    };
  }

  const { title, description, date, tags } = post.metadata;
  const fullTitle = `${title} | ${heroContent.name}`;

  return {
    title,
    description,
    ...(tags.length > 0 ? { keywords: tags } : {}),
    openGraph: {
      type: "article",
      siteName: heroContent.name,
      title: fullTitle,
      description,
      publishedTime: date,
      ...(tags.length > 0 ? { tags } : {}),
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
    },
  };
}

function NowItemSkeleton() {
  return (
    <div className="mt-6 animate-pulse space-y-4" aria-hidden="true">
      <div className="h-3 w-28 rounded bg-surface" />
      <div className="h-8 w-64 rounded bg-surface" />
      <div className="h-4 w-full max-w-md rounded bg-surface" />
    </div>
  );
}

export default function NowItemPage({ params }: NowItemPageProps) {
  return (
    <Container className="pt-2 pb-24">
      <BackLink href="/now" label="Back to Now" />
      <Suspense fallback={<NowItemSkeleton />}>
        <NowItemDetails params={params} />
      </Suspense>
    </Container>
  );
}
