import Link from "next/link";

interface ShowMoreLinkProps {
  href: string;
  label?: string;
}

/**
 * Centered rectangular link button with hover arrow micro-interaction.
 */
export function ShowMoreLink({ href, label = "Show more" }: ShowMoreLinkProps) {
  return (
    <div className="mt-8 flex justify-center">
      <Link
        href={href}
        className="group inline-flex items-center gap-1.5 rounded-md border border-border px-4 py-2 text-xs font-medium text-muted transition-all duration-150 hover:text-headline"
      >
        <span>{label}</span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </Link>
    </div>
  );
}
