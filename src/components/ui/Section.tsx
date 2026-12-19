import type { ReactNode } from "react";
import { SectionHeading } from "@/src/components/ui/SectionHeading";

interface SectionProps {
  id?: string;
  title?: string;
  children: ReactNode;
  className?: string;
}

/**
 * Reusable page section with anchor support and optional heading.
 */
export function Section({
  id,
  title,
  children,
  className = "",
}: SectionProps) {
  const headingId = id ? `${id}-heading` : undefined;

  return (
    <section
      id={id}
      aria-labelledby={title && headingId ? headingId : undefined}
      className={`scroll-mt-10 ${className}`.trim()}
    >
      {title && (
        <SectionHeading id={headingId} className="mb-5">
          {title}
        </SectionHeading>
      )}
      {children}
    </section>
  );
}
