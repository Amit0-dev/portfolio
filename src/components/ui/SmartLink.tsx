import Link from "next/link";
import type { ReactNode } from "react";

interface SmartLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
  title?: string;
}

/**
 * Renders a native anchor for external/mailto/tel URLs and Next.js Link for internal routes.
 */
export function SmartLink({
  href,
  children,
  className,
  ariaLabel,
  title,
}: SmartLinkProps) {
  const isExternal = href.startsWith("http://") || href.startsWith("https://");
  const isNative =
    isExternal || href.startsWith("mailto:") || href.startsWith("tel:");

  if (isNative) {
    return (
      <a
        href={href}
        aria-label={ariaLabel}
        title={title}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      title={title}
      className={className}
    >
      {children}
    </Link>
  );
}
