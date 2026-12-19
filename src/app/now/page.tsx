import type { Metadata } from "next";
import { Container } from "@/src/components/layout/Container";
import { BackLink } from "@/src/components/ui/BackLink";
import { NowCard } from "@/src/components/ui/NowCard";
import { nowSectionContent } from "@/src/data/portfolio";

export const metadata: Metadata = {
  title: "Now | Amit Pal",
  description: "Things Amit Pal is currently working on.",
};

export default function NowPage() {
  return (
    <Container className="pt-2 pb-24">
      <BackLink href="/" label="Back" />

      <h1 className="mt-2 text-xl font-semibold text-headline sm:text-2xl">
        {nowSectionContent.title}
      </h1>

      <div className="mt-8 space-y-5">
        {nowSectionContent.items.map((item) => (
          <NowCard key={item.id} item={item} href={`/now/${item.id}`} />
        ))}
      </div>
    </Container>
  );
}
