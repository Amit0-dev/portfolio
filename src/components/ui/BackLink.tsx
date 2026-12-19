import Link from "next/link";

interface BackLinkProps {
  href: string;
  label: string;
  className?: string;
}

/**
 * Minimal back navigation link with a left-pointing arrow.
 */
export function BackLink({ href, label, className = "" }: BackLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-headline ${className}`.trim()}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-3.5"
      >
        <path d="m12 19-7-7 7-7" />
        <path d="M19 12H5" />
      </svg>
      <span>{label}</span>
    </Link>
  );
}
