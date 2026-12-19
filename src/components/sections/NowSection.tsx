import { NowCard } from "@/src/components/ui/NowCard";
import { Section } from "@/src/components/ui/Section";
import type { NowSectionContent } from "@/src/types/portfolio";

interface NowSectionProps {
  content: NowSectionContent;
}

/**
 * Displays current focus items under "Things I'm currently working on".
 */
export function NowSection({ content }: NowSectionProps) {
  return (
    <Section id={content.id} title={content.title}>
      <div className="space-y-6">
        {content.items.map((item) => (
          <NowCard key={item.id} item={item} />
        ))}
      </div>
    </Section>
  );
}
