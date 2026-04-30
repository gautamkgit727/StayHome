import Link from "next/link";
import { FiCheckCircle, FiPauseCircle, FiSlash } from "react-icons/fi";
import { ActionIconButton } from "@/components/dashboard/ActionIconButton";
import DashboardShell from "@/components/dashboard/DashboardShell";
import StatusBadge from "@/components/dashboard/StatusBadge";
import TablePagination from "@/components/dashboard/TablePagination";
import { createQueryString, getQueryParam, itemMatchesSearch, paginateItems, parsePageParam, sortItems } from "@/lib/formatters";
import { getAllUsers } from "@/lib/site-data";

const sortAccessors = {
  name: (user) => user.name,
  email: (user) => user.email,
  phone: (user) => user.phone,
  status: (user) => user.status,
};

export default async function AdminUsersPage({ searchParams }) {
  const params = await searchParams;
  const query = getQueryParam(params, "q");
  const status = getQueryParam(params, "status");
  const sort = Object.hasOwn(sortAccessors, getQueryParam(params, "sort", "name"))
    ? getQueryParam(params, "sort", "name")
    : "name";
  const dir = getQueryParam(params, "dir", "asc") === "desc" ? "desc" : "asc";
  const page = parsePageParam(getQueryParam(params, "page", "1"));
  const listParams = { q: query, status, sort, dir };
  const redirectTo = `/admin/users${createQueryString(listParams, { page })}`;

  const users = (await getAllUsers()).filter((user) => user.role === "user");
  const filteredUsers = users.filter(
    (user) => (!status || user.status === status) && itemMatchesSearch(query, [user.name, user.email, user.phone, user.status])
  );
  const sortedUsers = sortItems(filteredUsers, sortAccessors[sort], dir);
  const pagination = paginateItems(sortedUsers, page, 8);

  return (
    <DashboardShell
      role="admin"
      section="users"
      title="User Management"
      description="Monitor customer accounts and keep user access healthy across the platform."
    >
      {params?.statusUpdated ? <div className="alert alert-success">User status updated successfully.</div> : null}
      {params?.error ? <div className="alert alert-danger">We could not update that user account.</div> : null}

      <div className="dashboard-panel">
        <div className="dashboard-list-toolbar">
          <form method="GET">
            <div className="form-group">
              <label>Search</label>
              <input type="text" name="q" className="form-control" placeholder="Search user, email or phone..." defaultValue={query} />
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
                <option value="phone">Phone</option>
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
            <Link href="/admin/users" className="btn btn-outline-secondary d-inline-flex align-items-center justify-content-center">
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
                <th>Phone</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {pagination.items.length ? (
                pagination.items.map((user) => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.phone || "-"}</td>
                    <td><StatusBadge status={user.status} /></td>
                    <td>
                      <div className="dashboard-table-actions">
                        <form action={`/api/users/${user.id}/status`} method="POST">
                          <input type="hidden" name="status" value="active" />
                          <input type="hidden" name="redirectTo" value={redirectTo} />
                          <ActionIconButton icon={FiCheckCircle} label={`Activate ${user.name}`} tone="success" />
                        </form>
                        <form action={`/api/users/${user.id}/status`} method="POST">
                          <input type="hidden" name="status" value="inactive" />
                          <input type="hidden" name="redirectTo" value={redirectTo} />
                          <ActionIconButton icon={FiPauseCircle} label={`Deactivate ${user.name}`} tone="muted" />
                        </form>
                        <form action={`/api/users/${user.id}/status`} method="POST">
                          <input type="hidden" name="status" value="blocked" />
                          <input type="hidden" name="redirectTo" value={redirectTo} />
                          <ActionIconButton icon={FiSlash} label={`Block ${user.name}`} tone="danger" />
                        </form>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="dashboard-table-empty">No users matched your current filters.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <TablePagination basePath="/admin/users" params={listParams} pagination={pagination} label="users" />
      </div>
    </DashboardShell>
  );
}
