import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/src/components/layout/Container";
import { BackLink } from "@/src/components/ui/BackLink";
import { nowSectionContent } from "@/src/data/portfolio";
import { getNowItem, NowItemDetails } from "./now-item-details";

interface NowItemPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return nowSectionContent.items.map((item) => ({ id: item.id }));
}

export async function generateMetadata({
  params,
}: NowItemPageProps): Promise<Metadata> {
  const { id } = await params;
  const item = getNowItem(id);

  if (!item) {
    return { title: "Not Found | Amit Pal" };
  }

  return {
    title: `${item.title} | Amit Pal`,
    description: item.description,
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
      <BackLink href="/now" label="All current work" />
      <Suspense fallback={<NowItemSkeleton />}>
        <NowItemDetails params={params} />
      </Suspense>
    </Container>
  );
}
