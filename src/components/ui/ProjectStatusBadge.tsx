import type { ProjectStatus } from "@/src/types/portfolio";

interface ProjectStatusBadgeProps {
  status: ProjectStatus;
}

const STATUS_STYLES: Record<
  ProjectStatus,
  { badge: string; dot: string }
> = {
  Completed: {
    badge:
      "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  Paused: {
    badge:
      "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-400",
    dot: "bg-amber-500",
  },
  Ongoing: {
    badge:
      "border-blue-500/25 bg-blue-500/10 text-blue-700 dark:text-blue-400",
    dot: "bg-blue-500",
  },
};

/**
 * Status pill with color-coded indicator dot for project lifecycle states.
 */
export function ProjectStatusBadge({ status }: ProjectStatusBadgeProps) {
  const styles = STATUS_STYLES[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium ${styles.badge}`}
    >
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full ${styles.dot}`}
      />
      <span>{status}</span>
    </span>
  );
}
