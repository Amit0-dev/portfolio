import type { ReactNode } from "react";

interface SectionHeadingProps {
  children: ReactNode;
  id?: string;
  className?: string;
}

/**
 * Consistent section headline styled with the primary headline color.
 */
export function SectionHeading({
  children,
  id,
  className = "",
}: SectionHeadingProps) {
  return (
    <h2
      id={id}
      className={`text-lg font-semibold text-headline ${className}`.trim()}
    >
      {children}
    </h2>
  );
}
