import Link from "next/link";
import { createQueryString } from "@/lib/formatters";

function getVisiblePages(currentPage, totalPages) {
  const startPage = Math.max(1, currentPage - 2);
  const endPage = Math.min(totalPages, startPage + 4);
  const adjustedStart = Math.max(1, endPage - 4);
  const pages = [];

  for (let page = adjustedStart; page <= endPage; page += 1) {
    pages.push(page);
  }

  return pages;
}

export default function TablePagination({ basePath, params, pagination, label = "results" }) {
  if (!pagination) {
    return null;
  }

  const { currentPage, totalItems, totalPages, startItem, endItem } = pagination;
  const pages = getVisiblePages(currentPage, totalPages);

  return (
    <div className="dashboard-pagination">
      <p className="dashboard-pagination-summary mb-0">
        {totalItems ? `Showing ${startItem}-${endItem} of ${totalItems} ${label}.` : `No ${label} found.`}
      </p>

      {totalItems ? (
        <div className="dashboard-pagination-links">
          <Link
            href={`${basePath}${createQueryString(params, { page: currentPage - 1 })}`}
            className={`dashboard-pagination-link ${currentPage <= 1 ? "dashboard-pagination-link-disabled" : ""}`}
            aria-disabled={currentPage <= 1}
            tabIndex={currentPage <= 1 ? -1 : undefined}
          >
            Previous
          </Link>

          {pages.map((page) => (
            <Link
              key={page}
              href={`${basePath}${createQueryString(params, { page })}`}
              className={`dashboard-pagination-link ${page === currentPage ? "dashboard-pagination-link-active" : ""}`}
            >
              {page}
            </Link>
          ))}

          <Link
            href={`${basePath}${createQueryString(params, { page: currentPage + 1 })}`}
            className={`dashboard-pagination-link ${currentPage >= totalPages ? "dashboard-pagination-link-disabled" : ""}`}
            aria-disabled={currentPage >= totalPages}
            tabIndex={currentPage >= totalPages ? -1 : undefined}
          >
            Next
          </Link>
        </div>
      ) : null}
    </div>
  );
}
