export default function StatusBadge({ status }) {
  const map = {
    approved: "badge badge-success",
    pending: "badge badge-warning",
    rejected: "badge badge-danger",
    active: "badge badge-success",
    inactive: "badge badge-secondary",
    blocked: "badge badge-dark",
    new: "badge badge-primary",
    contacted: "badge badge-info",
    qualified: "badge badge-success",
    closed: "badge badge-dark",
  };

  return <span className={map[status] || "badge badge-secondary"}>{status}</span>;
}
