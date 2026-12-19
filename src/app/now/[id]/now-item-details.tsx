import { notFound } from "next/navigation";
import { nowSectionContent } from "@/src/data/portfolio";

export function getNowItem(id: string) {
  return nowSectionContent.items.find((item) => item.id === id);
}

export async function NowItemDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = getNowItem(id);

  if (!item) {
    notFound();
  }

  const metaParts = [item.status, item.updatedAt].filter(Boolean);

  return (
    <>
      {metaParts.length > 0 && (
        <p className="mt-6 font-mono text-xs text-subtle">
          {metaParts.join(" \u00b7 ")}
        </p>
      )}

      <h1
        className={`${metaParts.length > 0 ? "mt-2" : "mt-6"} text-xl font-semibold capitalize text-headline sm:text-2xl`}
      >
        {item.title}
      </h1>

      <p className="mt-3 text-sm leading-relaxed text-muted">
        {item.description}
      </p>

      {item.details && item.details.length > 0 && (
        <div className="mt-6 space-y-4 border-t border-border pt-6">
          {item.details.map((paragraph, index) => (
            <p key={index} className="text-sm leading-relaxed text-muted">
              {paragraph}
            </p>
          ))}
        </div>
      )}
    </>
  );
}
