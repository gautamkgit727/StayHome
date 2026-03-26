import DashboardShell from "@/components/dashboard/DashboardShell";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { formatDate } from "@/lib/formatters";
import { getSession } from "@/lib/auth";
import { getVendorInquiries } from "@/lib/site-data";

export default async function DashboardInquiriesPage() {
  const session = await getSession();
  const inquiries = getVendorInquiries(session.id);

  return (
    <DashboardShell
      role="vendor"
      section="inquiries"
      title="Vendor Inquiries"
      description="Track incoming customer conversations linked to your approved and pending properties."
    >
      <div className="bg-white shadow-sm rounded p-4">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead>
              <tr>
                <th>Date</th>
                <th>Name</th>
                <th>Property</th>
                <th>Message</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {inquiries.map((inquiry) => (
                <tr key={inquiry.id}>
                  <td>{formatDate(inquiry.createdAt)}</td>
                  <td>{inquiry.name}</td>
                  <td>{inquiry.property?.title || "General Inquiry"}</td>
                  <td>{inquiry.message}</td>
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
