import DashboardShell from "@/components/dashboard/DashboardShell";
import MetricCard from "@/components/dashboard/MetricCard";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { getAdminStats, getAllProperties } from "@/lib/site-data";

export default async function AdminPage() {
  const [stats, latest] = await Promise.all([getAdminStats(), getAllProperties()]);

  return (
    <DashboardShell
      role="admin"
      section="overview"
      title="Admin Control Panel"
      description="Monitor platform activity, review properties, and manage marketplace participants."
    >
      <div className="row">
        <MetricCard label="Total Vendors" value={stats.totalVendors} />
        <MetricCard label="Total Users" value={stats.totalUsers} accent="info" />
        <MetricCard label="Total Properties" value={stats.totalProperties} />
        <MetricCard label="Pending Properties" value={stats.pendingProperties} accent="warning" />
        <MetricCard label="Approved Properties" value={stats.approvedProperties} accent="success" />
        <MetricCard label="Rejected Properties" value={stats.rejectedProperties} accent="danger" />
        <MetricCard label="Total Inquiries" value={stats.totalInquiries} accent="dark" />
      </div>

      <div className="dashboard-panel mb-4">
        <h4 className="mb-3">Latest Property Pipeline</h4>
        <div className="table-responsive">
          <table className="table table-hover dashboard-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Owner</th>
                <th>City</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {latest.slice(0, 5).map((property) => (
                <tr key={property.id}>
                  <td>{property.title}</td>
                  <td>{property.vendor?.name || "Unknown"}</td>
                  <td>{property.city}</td>
                  <td><StatusBadge status={property.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="dashboard-panel">
        <h4 className="mb-3">Future Content Controls</h4>
        <p className="mb-2">Homepage content blocks, testimonial sliders, and blog placeholders are organized for future CMS or admin-editor integration.</p>
        <p className="mb-0 text-muted">This pass keeps the template visually intact while preparing the data boundaries for future backend work.</p>
      </div>
    </DashboardShell>
  );
}
