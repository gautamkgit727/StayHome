import Link from "next/link";
import { FiCheckCircle, FiPauseCircle, FiSlash } from "react-icons/fi";
import { ActionIconButton } from "@/components/dashboard/ActionIconButton";
import DashboardShell from "@/components/dashboard/DashboardShell";
import StatusBadge from "@/components/dashboard/StatusBadge";
import TablePagination from "@/components/dashboard/TablePagination";
import { createQueryString, getQueryParam, itemMatchesSearch, paginateItems, parsePageParam, sortItems } from "@/lib/formatters";
import { getAllUsers } from "@/lib/site-data";

const sortAccessors = {
  name: (vendor) => vendor.name,
  email: (vendor) => vendor.email,
  company: (vendor) => vendor.company,
  status: (vendor) => vendor.status,
};

export default async function AdminVendorsPage({ searchParams }) {
  const params = await searchParams;
  const query = getQueryParam(params, "q");
  const status = getQueryParam(params, "status");
  const sort = Object.hasOwn(sortAccessors, getQueryParam(params, "sort", "name"))
    ? getQueryParam(params, "sort", "name")
    : "name";
  const dir = getQueryParam(params, "dir", "asc") === "desc" ? "desc" : "asc";
  const page = parsePageParam(getQueryParam(params, "page", "1"));
  const listParams = { q: query, status, sort, dir };
  const redirectTo = `/admin/vendors${createQueryString(listParams, { page })}`;

  const vendors = (await getAllUsers()).filter((user) => user.role === "vendor");
  const filteredVendors = vendors.filter(
    (vendor) => (!status || vendor.status === status) && itemMatchesSearch(query, [vendor.name, vendor.email, vendor.company, vendor.status])
  );
  const sortedVendors = sortItems(filteredVendors, sortAccessors[sort], dir);
  const pagination = paginateItems(sortedVendors, page, 8);

  return (
    <DashboardShell
      role="admin"
      section="vendors"
      title="Vendor Management"
      description="Approve, activate, or restrict vendor accounts and review profile readiness."
    >
      {params?.statusUpdated ? <div className="alert alert-success">Vendor status updated successfully.</div> : null}
      {params?.error ? <div className="alert alert-danger">We could not update that vendor account.</div> : null}

      <div className="dashboard-panel">
        <div className="dashboard-list-toolbar">
          <form method="GET">
            <div className="form-group">
              <label>Search</label>
              <input type="text" name="q" className="form-control" placeholder="Search vendor, email or company..." defaultValue={query} />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select name="status" className="form-control" defaultValue={status}>
                <option value="">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="blocked">Blocked</option>
              </select>
            </div>
            <div className="form-group">
              <label>Sort By</label>
              <select name="sort" className="form-control" defaultValue={sort}>
                <option value="name">Name</option>
                <option value="email">Email</option>
                <option value="company">Company</option>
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
            <Link href="/admin/vendors" className="btn btn-outline-secondary d-inline-flex align-items-center justify-content-center">
              Clear
            </Link>
          </form>
        </div>

        <div className="table-responsive">
          <table className="table table-hover dashboard-table dashboard-table-with-actions">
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
              {pagination.items.length ? (
                pagination.items.map((vendor) => (
                  <tr key={vendor.id}>
                    <td>{vendor.name}</td>
                    <td>{vendor.email}</td>
                    <td>{vendor.company || "-"}</td>
                    <td><StatusBadge status={vendor.status} /></td>
                    <td>
                      <div className="dashboard-table-actions">
                        <form action={`/api/users/${vendor.id}/status`} method="POST">
                          <input type="hidden" name="status" value="active" />
                          <input type="hidden" name="redirectTo" value={redirectTo} />
                          <ActionIconButton icon={FiCheckCircle} label={`Approve ${vendor.name}`} tone="success" />
                        </form>
                        <form action={`/api/users/${vendor.id}/status`} method="POST">
                          <input type="hidden" name="status" value="blocked" />
                          <input type="hidden" name="redirectTo" value={redirectTo} />
                          <ActionIconButton icon={FiSlash} label={`Block ${vendor.name}`} tone="warning" />
                        </form>
                        <form action={`/api/users/${vendor.id}/status`} method="POST">
                          <input type="hidden" name="status" value="inactive" />
                          <input type="hidden" name="redirectTo" value={redirectTo} />
                          <ActionIconButton icon={FiPauseCircle} label={`Deactivate ${vendor.name}`} tone="muted" />
                        </form>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="dashboard-table-empty">No vendors matched your current filters.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <TablePagination basePath="/admin/vendors" params={listParams} pagination={pagination} label="vendors" />
      </div>
    </DashboardShell>
  );
}
