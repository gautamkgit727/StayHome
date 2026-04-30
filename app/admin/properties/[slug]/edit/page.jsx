import { notFound } from "next/navigation";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import DashboardShell from "@/components/dashboard/DashboardShell";
import PropertyForm from "@/components/dashboard/PropertyForm";
import { getPropertyBySlug } from "@/lib/site-data";

export default async function AdminEditPropertyPage({ params }) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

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
      <div className="mb-4">
        <Link href="/admin/properties" className="btn btn-outline-secondary d-inline-flex align-items-center">
          <FiArrowLeft size={16} aria-hidden="true" className="mr-2" />
          <span>Back to properties</span>
        </Link>
      </div>
      <PropertyForm property={property} redirectTo="/admin/properties" />
    </DashboardShell>
  );
}
