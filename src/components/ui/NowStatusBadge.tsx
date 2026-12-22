import { StatusBadge, type StatusTone } from "@/src/components/ui/StatusBadge";
import type { NowStatus } from "@/src/types/portfolio";

interface NowStatusBadgeProps {
  status: NowStatus;
}

const NOW_STATUS_CONFIG: Record<
  NowStatus,
  { label: string; tone: StatusTone }
> = {
  current: { label: "Current", tone: "blue" },
  done: { label: "Done", tone: "green" },
};

/**
 * Status pill for current-work items.
 */
export function NowStatusBadge({ status }: NowStatusBadgeProps) {
  const config = NOW_STATUS_CONFIG[status];
  return <StatusBadge label={config.label} tone={config.tone} />;
}
