import Link from "next/link";
import { NowCard } from "@/src/components/ui/NowCard";
import { Section } from "@/src/components/ui/Section";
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

      {hasMore && (
        <div className="mt-8 flex justify-center">
          <Link
            href="/now"
            className="group inline-flex items-center gap-1.5 rounded-md border border-border px-4 py-2 text-xs font-medium text-muted transition-all duration-150 hover:text-headline"
          >
            <span>Show more</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
      )}
    </Section>
  );
}
