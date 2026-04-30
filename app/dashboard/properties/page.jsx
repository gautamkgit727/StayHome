import Link from "next/link";
import { FiEdit3, FiPlus, FiTrash2 } from "react-icons/fi";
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
import { getSession } from "@/lib/auth";
import { getVendorProperties } from "@/lib/site-data";

const sortAccessors = {
  title: (property) => property.title,
  type: (property) => property.propertyType,
  price: (property) => Number(property.price || 0),
  status: (property) => property.status,
};

export default async function DashboardPropertiesPage({ searchParams }) {
  const session = await getSession();
  const params = await searchParams;
  const query = getQueryParam(params, "q");
  const status = getQueryParam(params, "status");
  const sort = Object.hasOwn(sortAccessors, getQueryParam(params, "sort", "title"))
    ? getQueryParam(params, "sort", "title")
    : "title";
  const dir = getQueryParam(params, "dir", "asc") === "desc" ? "desc" : "asc";
  const page = parsePageParam(getQueryParam(params, "page", "1"));
  const listParams = { q: query, status, sort, dir };
  const redirectTo = `/dashboard/properties${createQueryString(listParams, { page })}`;

  const properties = await getVendorProperties(session.id);
  const filteredProperties = properties.filter(
    (property) =>
      (!status || property.status === status) &&
      itemMatchesSearch(query, [property.title, property.propertyType, property.city, property.status, formatListingPrice(property)])
  );
  const sortedProperties = sortItems(filteredProperties, sortAccessors[sort], dir);
  const pagination = paginateItems(sortedProperties, page, 8);

  return (
    <DashboardShell
      role="vendor"
      section="properties"
      title="My Properties"
      description="Review your property inventory and track approval workflow from one place."
    >
      {params?.saved ? <div className="alert alert-success">Property draft submitted successfully.</div> : null}
      {params?.deleted ? <div className="alert alert-success">Property removed successfully.</div> : null}
      {params?.error ? <div className="alert alert-danger">We could not complete that property action.</div> : null}

      <div className="dashboard-panel">
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap" style={{ gap: "12px" }}>
          <h4 className="mb-0">Owned Listings</h4>
          <Link href="/dashboard/properties/add" className="btn btn-primary d-inline-flex align-items-center">
            <FiPlus size={16} aria-hidden="true" className="mr-2" />
            <span>Add Property</span>
          </Link>
        </div>

        <div className="dashboard-list-toolbar">
          <form method="GET">
            <div className="form-group">
              <label>Search</label>
              <input type="text" name="q" className="form-control" placeholder="Search title, type or city..." defaultValue={query} />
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
                <option value="type">Type</option>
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
            <Link href="/dashboard/properties" className="btn btn-outline-secondary d-inline-flex align-items-center justify-content-center">
              Clear
            </Link>
          </form>
        </div>

        <div className="table-responsive">
          <table className="table table-hover dashboard-table dashboard-table-with-actions">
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
              {pagination.items.length ? (
                pagination.items.map((property) => (
                  <tr key={property.id}>
                    <td>{property.title}</td>
                    <td>{property.propertyType}</td>
                    <td>{formatListingPrice(property)}</td>
                    <td><StatusBadge status={property.status} /></td>
                    <td>
                      <div className="dashboard-table-actions">
                        <ActionIconLink
                          href={`/dashboard/properties/${property.slug}/edit`}
                          icon={FiEdit3}
                          label={`Edit ${property.title}`}
                          tone="primary"
                        />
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

        <TablePagination basePath="/dashboard/properties" params={listParams} pagination={pagination} label="properties" />
      </div>
    </DashboardShell>
  );
}
