import Link from "next/link";
import { FiEdit3 } from "react-icons/fi";
import { ActionIconLink } from "@/components/dashboard/ActionIconButton";
import DashboardShell from "@/components/dashboard/DashboardShell";
import MetricCard from "@/components/dashboard/MetricCard";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { getSession } from "@/lib/auth";
import { getVendorInquiries, getVendorProperties, getVendorStats } from "@/lib/site-data";

export default async function DashboardPage() {
  const session = await getSession();
  const [stats, properties, inquiries] = await Promise.all([
    getVendorStats(session.id),
    getVendorProperties(session.id),
    getVendorInquiries(session.id),
  ]);

  return (
    <DashboardShell
      role="vendor"
      section="overview"
      title="Vendor Dashboard"
      // description="Manage your listings, monitor approval status, and respond to incoming property inquiries."
    >
      <div className="row">
        <MetricCard label="Total Properties" value={stats.totalProperties} />
        <MetricCard label="Pending Review" value={stats.pendingProperties} accent="warning" />
        <MetricCard label="Approved Listings" value={stats.approvedProperties} accent="success" />
        <MetricCard label="Rejected Listings" value={stats.rejectedProperties} accent="danger" />
        <MetricCard label="Total Inquiries" value={stats.totalInquiries} accent="info" />
      </div>

      <div className="dashboard-panel mb-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4 className="mb-0">Recent Properties</h4>
          <Link href="/dashboard/properties" className="btn btn-outline-primary btn-sm">View All</Link>
        </div>
        <div className="table-responsive">
          <table className="table table-hover dashboard-table dashboard-table-with-actions">
            <thead>
              <tr>
                <th>Title</th>
                <th>City</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {properties.slice(0, 4).map((property) => (
                <tr key={property.id}>
                  <td>{property.title}</td>
                  <td>{property.city}</td>
                  <td><StatusBadge status={property.status} /></td>
                  <td>
                    <div className="dashboard-table-actions">
                      <ActionIconLink
                        href={`/dashboard/properties/${property.slug}/edit`}
                        icon={FiEdit3}
                        label={`Edit ${property.title}`}
                        tone="primary"
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="dashboard-panel">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4 className="mb-0">Latest Inquiries</h4>
          <Link href="/dashboard/inquiries" className="btn btn-outline-primary btn-sm">View All</Link>
        </div>
        <div className="table-responsive">
          <table className="table table-hover dashboard-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Property</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {inquiries.slice(0, 5).map((inquiry) => (
                <tr key={inquiry.id}>
                  <td>{inquiry.name}</td>
                  <td>{inquiry.property?.title || "General Inquiry"}</td>
                  <td><StatusBadge status={inquiry.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
}
