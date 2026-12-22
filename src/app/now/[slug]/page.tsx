import { Suspense } from "react";
import { Container } from "@/src/components/layout/Container";
import { BackLink } from "@/src/components/ui/BackLink";
import { NowItemDetails } from "./now-item-details";

interface NowItemPageProps {
  params: Promise<{ slug: string }>;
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
