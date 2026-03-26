import { notFound } from "next/navigation";
import DashboardShell from "@/components/dashboard/DashboardShell";
import PropertyForm from "@/components/dashboard/PropertyForm";
import { getSession } from "@/lib/auth";
import { getPropertyBySlug } from "@/lib/site-data";

export default async function DashboardEditPropertyPage({ params }) {
  const session = await getSession();
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property || property.vendorId !== session.id) {
    notFound();
  }

  return (
    <DashboardShell
      role="vendor"
      section="properties"
      title={`Edit ${property.title}`}
      description="Update your listing draft and prepare it for admin review."
    >
      <PropertyForm property={property} redirectTo="/dashboard/properties" />
    </DashboardShell>
  );
}
