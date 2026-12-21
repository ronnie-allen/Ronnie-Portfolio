import type { Status } from '../content/work';

type StatusBadgeProps = {
  status: Status;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return <span className="status-badge">{status}</span>;
}
