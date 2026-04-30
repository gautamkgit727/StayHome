import Link from "next/link";
import DashboardShell from "@/components/dashboard/DashboardShell";
import StatusBadge from "@/components/dashboard/StatusBadge";
import TablePagination from "@/components/dashboard/TablePagination";
import {
  formatDate,
  getQueryParam,
  itemMatchesSearch,
  paginateItems,
  parsePageParam,
  sortItems,
} from "@/lib/formatters";
import { getSession } from "@/lib/auth";
import { getVendorInquiries } from "@/lib/site-data";

const sortAccessors = {
  date: (inquiry) => inquiry.createdAt,
  customer: (inquiry) => inquiry.name,
  property: (inquiry) => inquiry.property?.title || "",
  status: (inquiry) => inquiry.status,
};

export default async function DashboardInquiriesPage({ searchParams }) {
  const session = await getSession();
  const params = await searchParams;
  const query = getQueryParam(params, "q");
  const status = getQueryParam(params, "status");
  const sort = Object.hasOwn(sortAccessors, getQueryParam(params, "sort", "date"))
    ? getQueryParam(params, "sort", "date")
    : "date";
  const dir = getQueryParam(params, "dir", "desc") === "asc" ? "asc" : "desc";
  const page = parsePageParam(getQueryParam(params, "page", "1"));
  const listParams = { q: query, status, sort, dir };

  const inquiries = await getVendorInquiries(session.id);
  const filteredInquiries = inquiries.filter(
    (inquiry) =>
      (!status || inquiry.status === status) &&
      itemMatchesSearch(query, [
        inquiry.name,
        inquiry.email,
        inquiry.property?.title,
        inquiry.message,
        inquiry.status,
        formatDate(inquiry.createdAt),
      ])
  );
  const sortedInquiries = sortItems(filteredInquiries, sortAccessors[sort], dir);
  const pagination = paginateItems(sortedInquiries, page, 10);

  return (
    <DashboardShell
      role="vendor"
      section="inquiries"
      title="Vendor Inquiries"
      description="Track incoming customer conversations linked to your approved and pending properties."
    >
      <div className="dashboard-panel">
        <div className="dashboard-list-toolbar">
          <form method="GET">
            <div className="form-group">
              <label>Search</label>
              <input type="text" name="q" className="form-control" placeholder="Search customer, property or message..." defaultValue={query} />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select name="status" className="form-control" defaultValue={status}>
                <option value="">All Statuses</option>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="qualified">Qualified</option>
                <option value="closed">Closed</option>
              </select>
            </div>
            <div className="form-group">
              <label>Sort By</label>
              <select name="sort" className="form-control" defaultValue={sort}>
                <option value="date">Date</option>
                <option value="customer">Customer</option>
                <option value="property">Property</option>
                <option value="status">Status</option>
              </select>
            </div>
            <div className="form-group">
              <label>Order</label>
              <select name="dir" className="form-control" defaultValue={dir}>
                <option value="desc">Newest First</option>
                <option value="asc">Oldest First</option>
              </select>
            </div>
            <button className="btn btn-primary" type="submit">Apply</button>
            <Link href="/dashboard/inquiries" className="btn btn-outline-secondary d-inline-flex align-items-center justify-content-center">
              Clear
            </Link>
          </form>
        </div>

        <div className="table-responsive">
          <table className="table table-hover dashboard-table">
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
              {pagination.items.length ? (
                pagination.items.map((inquiry) => (
                  <tr key={inquiry.id}>
                    <td>{formatDate(inquiry.createdAt)}</td>
                    <td>{inquiry.name}</td>
                    <td>{inquiry.property?.title || "General Inquiry"}</td>
                    <td>{inquiry.message}</td>
                    <td><StatusBadge status={inquiry.status} /></td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="dashboard-table-empty">No inquiries matched your current filters.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <TablePagination basePath="/dashboard/inquiries" params={listParams} pagination={pagination} label="inquiries" />
      </div>
    </DashboardShell>
  );
}
