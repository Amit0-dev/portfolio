import { StatusBadge, type StatusTone } from "@/src/components/ui/StatusBadge";
import type { ProjectStatus } from "@/src/types/portfolio";

interface ProjectStatusBadgeProps {
  status: ProjectStatus;
}

const STATUS_TONES: Record<ProjectStatus, StatusTone> = {
  Completed: "green",
  Paused: "amber",
  Ongoing: "blue",
};

/**
 * Status pill for project lifecycle states.
 */
export function ProjectStatusBadge({ status }: ProjectStatusBadgeProps) {
  return <StatusBadge label={status} tone={STATUS_TONES[status]} />;
}
