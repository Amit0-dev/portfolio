interface ArrowUpRightIconProps {
  className?: string;
}

/**
 * Diagonal top-right arrow icon indicating a clickable link.
 */
export function ArrowUpRightIcon({
  className = "size-3.5",
}: ArrowUpRightIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}
