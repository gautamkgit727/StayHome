export default function MetricCard({ label, value, accent = "primary" }) {
  return (
    <div className="col-md-6 col-xl-4 mb-4">
      <div className={`bg-white border-left border-${accent} shadow-sm h-100 py-3 px-4 rounded`}>
        <p className="text-uppercase small mb-2 text-muted">{label}</p>
        <h3 className="mb-0">{value}</h3>
      </div>
    </div>
  );
}
