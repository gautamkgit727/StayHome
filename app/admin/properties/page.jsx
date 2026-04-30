import Link from "next/link";
import { FiCheckCircle, FiEdit3, FiTrash2, FiXCircle } from "react-icons/fi";
import { ActionIconButton, ActionIconLink } from "@/components/dashboard/ActionIconButton";
import DashboardShell from "@/components/dashboard/DashboardShell";
import StatusBadge from "@/components/dashboard/StatusBadge";
import TablePagination from "@/components/dashboard/TablePagination";
import {
  createQueryString,
  formatListingPrice,
  getQueryParam,
  itemMatchesSearch,
  paginateItems,
  parsePageParam,
  sortItems,
} from "@/lib/formatters";
import { getAllProperties } from "@/lib/site-data";

const sortAccessors = {
  title: (property) => property.title,
  vendor: (property) => property.vendor?.name || "",
  price: (property) => Number(property.price || 0),
  status: (property) => property.status,
};

export default async function AdminPropertiesPage({ searchParams }) {
  const params = await searchParams;
  const query = getQueryParam(params, "q");
  const status = getQueryParam(params, "status");
  const sort = Object.hasOwn(sortAccessors, getQueryParam(params, "sort", "title"))
    ? getQueryParam(params, "sort", "title")
    : "title";
  const dir = getQueryParam(params, "dir", "asc") === "desc" ? "desc" : "asc";
  const page = parsePageParam(getQueryParam(params, "page", "1"));
  const listParams = { q: query, status, sort, dir };
  const redirectTo = `/admin/properties${createQueryString(listParams, { page })}`;

  const properties = await getAllProperties();
  const filteredProperties = properties.filter(
    (property) =>
      (!status || property.status === status) &&
      itemMatchesSearch(query, [
        property.title,
        property.vendor?.name,
        property.propertyType,
        property.city,
        property.status,
        formatListingPrice(property),
      ])
  );
  const sortedProperties = sortItems(filteredProperties, sortAccessors[sort], dir);
  const pagination = paginateItems(sortedProperties, page, 8);

  return (
    <DashboardShell
      role="admin"
      section="properties"
      title="Admin Property Management"
      description="Review, filter, approve, reject, and edit properties across the marketplace."
    >
      {params?.saved ? <div className="alert alert-success">Property changes saved successfully.</div> : null}
      {params?.deleted ? <div className="alert alert-success">Property deleted successfully.</div> : null}
      {params?.statusUpdated ? <div className="alert alert-success">Property status updated successfully.</div> : null}
      {params?.error ? <div className="alert alert-danger">We could not complete that property action.</div> : null}

      <div className="dashboard-panel">
        <div className="dashboard-list-toolbar">
          <form method="GET">
            <div className="form-group">
              <label>Search</label>
              <input type="text" name="q" className="form-control" placeholder="Search title, vendor, city..." defaultValue={query} />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select name="status" className="form-control" defaultValue={status}>
                <option value="">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <div className="form-group">
              <label>Sort By</label>
              <select name="sort" className="form-control" defaultValue={sort}>
                <option value="title">Title</option>
                <option value="vendor">Vendor</option>
                <option value="price">Price</option>
                <option value="status">Status</option>
              </select>
            </div>
            <div className="form-group">
              <label>Order</label>
              <select name="dir" className="form-control" defaultValue={dir}>
                <option value="asc">Ascending</option>
                <option value="desc">Descending</option>
              </select>
            </div>
            <button className="btn btn-primary" type="submit">Apply</button>
            <Link href="/admin/properties" className="btn btn-outline-secondary d-inline-flex align-items-center justify-content-center">
              Clear
            </Link>
          </form>
        </div>

        <div className="table-responsive">
          <table className="table table-hover dashboard-table dashboard-table-with-actions">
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
              {pagination.items.length ? (
                pagination.items.map((property) => (
                  <tr key={property.id}>
                    <td>{property.title}</td>
                    <td>{property.vendor?.name}</td>
                    <td>{formatListingPrice(property)}</td>
                    <td><StatusBadge status={property.status} /></td>
                    <td>
                      <div className="dashboard-table-actions">
                        <ActionIconLink
                          href={`/admin/properties/${property.slug}/edit`}
                          icon={FiEdit3}
                          label={`Edit ${property.title}`}
                          tone="primary"
                        />
                        <form action={`/api/properties/${property.slug}/status`} method="POST">
                          <input type="hidden" name="status" value="approved" />
                          <input type="hidden" name="redirectTo" value={redirectTo} />
                          <ActionIconButton icon={FiCheckCircle} label={`Approve ${property.title}`} tone="success" />
                        </form>
                        <form action={`/api/properties/${property.slug}/status`} method="POST">
                          <input type="hidden" name="status" value="rejected" />
                          <input type="hidden" name="redirectTo" value={redirectTo} />
                          <ActionIconButton icon={FiXCircle} label={`Reject ${property.title}`} tone="warning" />
                        </form>
                        <form action={`/api/properties/${property.slug}`} method="POST">
                          <input type="hidden" name="intent" value="delete" />
                          <input type="hidden" name="redirectTo" value={redirectTo} />
                          <ActionIconButton icon={FiTrash2} label={`Delete ${property.title}`} tone="danger" />
                        </form>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="dashboard-table-empty">No properties matched your current filters.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <TablePagination basePath="/admin/properties" params={listParams} pagination={pagination} label="properties" />
      </div>
    </DashboardShell>
  );
}
