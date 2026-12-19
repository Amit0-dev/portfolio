import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/**
 * Centers page content within a consistent single-column max width.
 */
export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-2xl px-6 ${className}`.trim()}>
      {children}
    </div>
  );
}
