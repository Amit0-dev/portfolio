import type { Metadata } from "next";
import { Container } from "@/src/components/layout/Container";
import { BackLink } from "@/src/components/ui/BackLink";
import { NowCard } from "@/src/components/ui/NowCard";
import { getMetadata } from "@/src/lib/github";

export const metadata: Metadata = {
  title: "Now",
  description: "Things I'm currently working on.",
};

export default async function NowPage() {
  const nowMetadata = (await getMetadata("now")) ?? [];

  return (
    <Container className="pt-2 pb-24">
      <BackLink href="/" label="Back" />

      <h1 className="mt-2 text-xl font-semibold text-headline sm:text-2xl">
        Things I&apos;m currently working on
      </h1>

      <div className="mt-8 space-y-5">
        {nowMetadata.length > 0 ? (
          nowMetadata.map((item) => (
            <NowCard
              key={item.slug}
              item={item}
              href={`/now/${item.slug}`}
            />
          ))
        ) : (
          <p className="text-sm text-muted">Nothing published yet.</p>
        )}
      </div>
    </Container>
  );
}
