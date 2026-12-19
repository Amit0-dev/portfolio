import { NowCard } from "@/src/components/ui/NowCard";
import { Section } from "@/src/components/ui/Section";
import { ShowMoreLink } from "@/src/components/ui/ShowMoreLink";
import type { NowSectionContent } from "@/src/types/portfolio";

const MAX_VISIBLE_NOW_ITEMS = 2;

interface NowSectionProps {
  content: NowSectionContent;
}

/**
 * Displays up to two current focus items on the home page with a link to all items.
 */
export function NowSection({ content }: NowSectionProps) {
  const visibleItems = content.items.slice(0, MAX_VISIBLE_NOW_ITEMS);
  const hasMore = content.items.length > MAX_VISIBLE_NOW_ITEMS;

  return (
    <Section id={content.id} title={content.title}>
      <div className="space-y-6">
        {visibleItems.map((item) => (
          <NowCard key={item.id} item={item} />
        ))}
      </div>

      {hasMore && <ShowMoreLink href="/now" />}
    </Section>
  );
}
