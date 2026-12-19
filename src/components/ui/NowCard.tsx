import { ArrowUpRightIcon } from "@/src/components/ui/ArrowUpRightIcon";
import { SmartLink } from "@/src/components/ui/SmartLink";
import type { NowItem } from "@/src/types/portfolio";

interface NowCardProps {
  item: NowItem;
}

/**
 * Dedicated card for an item in the "Things I'm currently working on" section.
 */
export function NowCard({ item }: NowCardProps) {
  const titleContent = (
    <h3 className="inline-flex items-center gap-1 text-sm font-semibold text-headline">
      <span>{item.title}</span>
      {item.href && (
        <ArrowUpRightIcon className="size-3.5 text-muted group-hover:text-headline" />
      )}
    </h3>
  );

  return (
    <article className="space-y-1">
      {item.href ? (
        <SmartLink
          href={item.href}
          className="group inline-flex items-center transition-opacity hover:opacity-80"
        >
          {titleContent}
        </SmartLink>
      ) : (
        titleContent
      )}

      <p className="text-sm leading-relaxed text-muted">{item.description}</p>
    </article>
  );
}
