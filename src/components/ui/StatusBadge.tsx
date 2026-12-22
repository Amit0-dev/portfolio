export type StatusTone = "green" | "amber" | "blue";

interface StatusBadgeProps {
  label: string;
  tone: StatusTone;
}

const TONE_CLASSES: Record<StatusTone, { badge: string; dot: string }> = {
  green: {
    badge:
      "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  amber: {
    badge:
      "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-400",
    dot: "bg-amber-500",
  },
  blue: {
    badge:
      "border-blue-500/25 bg-blue-500/10 text-blue-700 dark:text-blue-400",
    dot: "bg-blue-500",
  },
};

/**
 * Reusable status pill with a color-coded indicator dot.
 */
export function StatusBadge({ label, tone }: StatusBadgeProps) {
  const styles = TONE_CLASSES[tone];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium ${styles.badge}`}
    >
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full ${styles.dot}`}
      />
      <span>{label}</span>
    </span>
  );
}
