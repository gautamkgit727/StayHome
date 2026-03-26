import Link from "next/link";
import DashboardShell from "@/components/dashboard/DashboardShell";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { formatListingPrice } from "@/lib/formatters";
import { getAllProperties } from "@/lib/site-data";

export default async function AdminPropertiesPage({ searchParams }) {
  const params = await searchParams;
  const status = params?.status || "";
  const properties = getAllProperties().filter((property) => (!status ? true : property.status === status));

  return (
    <DashboardShell
      role="admin"
      section="properties"
      title="Admin Property Management"
      description="Review, filter, approve, reject, and edit properties across the marketplace."
    >
      <div className="bg-white shadow-sm rounded p-4">
        <form className="row align-items-end mb-4">
          <div className="col-md-4">
            <label>Status Filter</label>
            <select name="status" className="form-control" defaultValue={status}>
              <option value="">All</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          <div className="col-md-2">
            <button className="btn btn-primary btn-block">Apply</button>
          </div>
        </form>
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead>
              <tr>
                <th>Title</th>
                <th>Vendor</th>
                <th>Price</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {properties.map((property) => (
                <tr key={property.id}>
                  <td>{property.title}</td>
                  <td>{property.vendor?.name}</td>
                  <td>{formatListingPrice(property)}</td>
                  <td><StatusBadge status={property.status} /></td>
                  <td>
                    <Link href={`/admin/properties/${property.slug}/edit`} className="mr-3">Edit</Link>
                    <span className="mr-3 text-success">Approve</span>
                    <span className="mr-3 text-danger">Reject</span>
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
