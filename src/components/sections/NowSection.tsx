import { NowCard } from "@/src/components/ui/NowCard";
import { Section } from "@/src/components/ui/Section";
import { ShowMoreLink } from "@/src/components/ui/ShowMoreLink";
import { NowMetadata } from "@/src/types/portfolio";

const MAX_VISIBLE_NOW_ITEMS = 2;

interface NowSectionProps {
  items: NowMetadata[] | null;
  id?: string;
  title?: string;
}

/**
 * Displays up to two current focus items on the home page with a link to all items.
 */
export function NowSection({
  items,
  id = "now",
  title = "Things I'm currently working on",
}: NowSectionProps) {
  const safeItems = items ?? [];
  const visibleItems = safeItems.slice(0, MAX_VISIBLE_NOW_ITEMS);
  const hasMore = safeItems.length > MAX_VISIBLE_NOW_ITEMS;

  return (
    <Section id={id} title={title}>
      {visibleItems.length > 0 ? (
        <div className="space-y-6">
          {visibleItems.map((item) => (
            <NowCard
              key={item.slug}
              item={item}
              href={`/now/${item.slug}`}
            />
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted">Nothing published yet.</p>
      )}

      {hasMore && <ShowMoreLink href="/now" />}
    </Section>
  );
}
