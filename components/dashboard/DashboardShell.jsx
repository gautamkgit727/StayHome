import Link from "next/link";
import { getSession } from "@/lib/auth";

const navByRole = {
  vendor: [
    { key: "overview", label: "Overview", href: "/dashboard" },
    { key: "properties", label: "My Properties", href: "/dashboard/properties" },
    { key: "add-property", label: "Add Property", href: "/dashboard/properties/add" },
    { key: "inquiries", label: "Inquiries", href: "/dashboard/inquiries" },
  ],
  admin: [
    { key: "overview", label: "Overview", href: "/admin" },
    { key: "properties", label: "Properties", href: "/admin/properties" },
    { key: "vendors", label: "Vendors", href: "/admin/vendors" },
    { key: "users", label: "Users", href: "/admin/users" },
    { key: "inquiries", label: "Inquiries", href: "/admin/inquiries" },
  ],
};

export default async function DashboardShell({ role, section, title, description, children }) {
  const session = await getSession();
  const links = navByRole[role] || [];

  return (
    <>
      <section className="hero-wrap hero-wrap-2" style={{ backgroundImage: "url('/images/bg_3.jpg')" }}>
        <div className="overlay"></div>
        <div className="container">
          <div className="row no-gutters slider-text align-items-end justify-content-start">
            <div className="col-md-8 ftco-animate pb-5">
              <p className="breadcrumbs">
                <span className="mr-2">
                  <Link href="/">Home</Link>
                </span>
                <span>{role === "admin" ? "Admin" : "Vendor Dashboard"}</span>
              </p>
              <h1 className="mb-3 bread">{title}</h1>
              <p className="text-white-50 mb-0">{description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-section bg-light">
        <div className="container-fluid px-md-5">
          <div className="row">
            <div className="col-lg-3 mb-4">
              <div className="bg-white shadow-sm rounded p-4 mb-4">
                <p className="text-uppercase small text-muted mb-2">Signed in as</p>
                <h4 className="mb-1">{session?.name || "Guest"}</h4>
                <p className="mb-3 text-muted">{session?.email}</p>
                <div className="d-flex flex-column">
                  <Link href="/" className="btn btn-outline-primary mb-2">
                    Back to website
                  </Link>
                  <form action="/api/auth/logout" method="POST">
                    <button type="submit" className="btn btn-dark btn-block">
                      Logout
                    </button>
                  </form>
                </div>
              </div>

              <div className="bg-white shadow-sm rounded p-4">
                <h5 className="mb-3">{role === "admin" ? "Admin Tools" : "Vendor Tools"}</h5>
                <ul className="list-unstyled mb-0">
                  {links.map((link) => (
                    <li key={link.key} className="mb-2">
                      <Link
                        href={link.href}
                        className={`d-block px-3 py-2 rounded ${section === link.key ? "bg-primary text-white" : "bg-light"}`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="col-lg-9">
              <div className="alert alert-info">
                Demo mode is enabled. The dashboards are wired with mock data and API-ready structure for future
                database integration.
              </div>
              {children}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
