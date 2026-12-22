import { ArrowUpRightIcon } from "@/src/components/ui/ArrowUpRightIcon";
import { NowStatusBadge } from "@/src/components/ui/NowStatusBadge";
import { SmartLink } from "@/src/components/ui/SmartLink";
import type { NowMetadata } from "@/src/types/portfolio";

interface NowCardProps {
  item: NowMetadata;
  href?: string;
}

/**
 * Dedicated card for an item in the "Things I'm currently working on" section.
 */
export function NowCard({ item, href }: NowCardProps) {
  const targetHref = href ?? `/now/${item.slug}`;
  const hasTags = item.tags.length > 0;

  const titleContent = (
    <h3 className="inline-flex items-center gap-1 text-sm font-semibold text-headline">
      <span>{item.title}</span>
      {targetHref && (
        <ArrowUpRightIcon className="size-3.5 text-muted group-hover:text-headline" />
      )}
    </h3>
  );

  return (
    <article className="space-y-1.5">
      <div className="flex flex-wrap items-center gap-2.5">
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

        {item.status && <NowStatusBadge status={item.status} />}
      </div>

      <p className="text-sm leading-relaxed text-muted">{item.description}</p>

      {(item.date || hasTags) && (
        <div className="flex flex-wrap items-center gap-2 pt-0.5 font-mono text-xs text-subtle">
          {item.date && <time dateTime={item.date}>{item.date}</time>}
          {item.date && hasTags && <span aria-hidden="true">&middot;</span>}
          {hasTags && <span>{item.tags.join(" \u00b7 ")}</span>}
        </div>
      )}
    </article>
  );
}
