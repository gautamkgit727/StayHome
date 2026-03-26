import { notFound } from "next/navigation";
import DashboardShell from "@/components/dashboard/DashboardShell";
import PropertyForm from "@/components/dashboard/PropertyForm";
import { getPropertyBySlug } from "@/lib/site-data";

export default async function AdminEditPropertyPage({ params }) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  return (
    <DashboardShell
      role="admin"
      section="properties"
      title={`Admin Edit: ${property.title}`}
      description="Admin can review and edit any marketplace property before or after approval."
    >
      <PropertyForm property={property} redirectTo="/admin/properties" />
    </DashboardShell>
  );
}
