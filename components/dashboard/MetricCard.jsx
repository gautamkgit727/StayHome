export default function MetricCard({ label, value, accent = "primary" }) {
  return (
    <div className="col-sm-6 col-xl-3 mb-4">
      <div className={`dashboard-metric-card dashboard-metric-${accent}`}>
        <p className="text-uppercase small mb-2 text-muted">{label}</p>
        <h3 className="mb-0">{value}</h3>
      </div>
    </div>
  );
}
