import DashboardShell from "@/components/dashboard/DashboardShell";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { formatDate } from "@/lib/formatters";
import { getAllProperties, getVendorById, inquiries } from "@/lib/site-data";

export default async function AdminInquiriesPage({ searchParams }) {
  const params = await searchParams;
  const propertyFilter = params?.property || "";
  const vendorFilter = params?.vendor || "";
  const properties = getAllProperties();

  const rows = inquiries
    .map((inquiry) => ({
      ...inquiry,
      property: properties.find((property) => property.id === inquiry.propertyId),
      vendor: getVendorById(inquiry.vendorId),
    }))
    .filter((inquiry) => (!propertyFilter ? true : inquiry.property?.slug === propertyFilter))
    .filter((inquiry) => (!vendorFilter ? true : inquiry.vendor?.id === vendorFilter));

  return (
    <DashboardShell
      role="admin"
      section="inquiries"
      title="Inquiry Management"
      description="Review property leads by property, vendor, and current follow-up status."
    >
      <div className="bg-white shadow-sm rounded p-4">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead>
              <tr>
                <th>Date</th>
                <th>Customer</th>
                <th>Property</th>
                <th>Vendor</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((inquiry) => (
                <tr key={inquiry.id}>
                  <td>{formatDate(inquiry.createdAt)}</td>
                  <td>{inquiry.name}</td>
                  <td>{inquiry.property?.title || "General Inquiry"}</td>
                  <td>{inquiry.vendor?.name || "Unassigned"}</td>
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
