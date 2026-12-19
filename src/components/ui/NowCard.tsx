import { ArrowUpRightIcon } from "@/src/components/ui/ArrowUpRightIcon";
import { SmartLink } from "@/src/components/ui/SmartLink";
import type { NowItem } from "@/src/types/portfolio";

interface NowCardProps {
  item: NowItem;
  href?: string;
}

/**
 * Dedicated card for an item in the "Things I'm currently working on" section.
 */
export function NowCard({ item, href }: NowCardProps) {
  const targetHref = href ?? item.href;

  const titleContent = (
    <h3 className="inline-flex items-center gap-1 text-sm font-semibold text-headline">
      <span>{item.title}</span>
      {targetHref && (
        <ArrowUpRightIcon className="size-3.5 text-muted group-hover:text-headline" />
      )}
    </h3>
  );

  return (
    <article className="space-y-1">
      {targetHref ? (
        <SmartLink
          href={targetHref}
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
