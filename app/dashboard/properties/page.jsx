import Link from "next/link";
import DashboardShell from "@/components/dashboard/DashboardShell";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { formatListingPrice } from "@/lib/formatters";
import { getSession } from "@/lib/auth";
import { getVendorProperties } from "@/lib/site-data";

export default async function DashboardPropertiesPage({ searchParams }) {
  const session = await getSession();
  const params = await searchParams;
  const properties = getVendorProperties(session.id);

  return (
    <DashboardShell
      role="vendor"
      section="properties"
      title="My Properties"
      description="Review your property inventory and track approval workflow from one place."
    >
      {params?.saved ? <div className="alert alert-success">Mock draft submitted successfully.</div> : null}
      <div className="bg-white shadow-sm rounded p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="mb-0">Owned Listings</h4>
          <Link href="/dashboard/properties/add" className="btn btn-primary">Add Property</Link>
        </div>
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead>
              <tr>
                <th>Title</th>
                <th>Type</th>
                <th>Price</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {properties.map((property) => (
                <tr key={property.id}>
                  <td>{property.title}</td>
                  <td>{property.propertyType}</td>
                  <td>{formatListingPrice(property)}</td>
                  <td><StatusBadge status={property.status} /></td>
                  <td>
                    <Link href={`/dashboard/properties/${property.slug}/edit`} className="mr-3">Edit</Link>
                    <span className="text-muted">Delete</span>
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
