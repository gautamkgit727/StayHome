import DashboardShell from "@/components/dashboard/DashboardShell";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { users } from "@/lib/site-data";

export default function AdminVendorsPage() {
  const vendors = users.filter((user) => user.role === "vendor");

  return (
    <DashboardShell
      role="admin"
      section="vendors"
      title="Vendor Management"
      description="Approve, activate, or restrict vendor accounts and review profile readiness."
    >
      <div className="bg-white shadow-sm rounded p-4">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Company</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {vendors.map((vendor) => (
                <tr key={vendor.id}>
                  <td>{vendor.name}</td>
                  <td>{vendor.email}</td>
                  <td>{vendor.company}</td>
                  <td><StatusBadge status={vendor.status} /></td>
                  <td>
                    <span className="mr-3 text-success">Approve</span>
                    <span className="mr-3 text-warning">Block</span>
                    <span className="text-muted">Deactivate</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
}
