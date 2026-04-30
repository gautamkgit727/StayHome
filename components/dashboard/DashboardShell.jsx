import DashboardChrome from "@/components/dashboard/DashboardChrome";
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

  return (
    <DashboardChrome
      role={role}
      section={section}
      title={title}
      description={description}
      user={{
        name: session?.name || "Guest",
        email: session?.email || "",
      }}
      links={navByRole[role] || []}
    >
      {children}
    </DashboardChrome>
  );
}
