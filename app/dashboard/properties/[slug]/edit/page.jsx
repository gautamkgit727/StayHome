import { notFound } from "next/navigation";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import DashboardShell from "@/components/dashboard/DashboardShell";
import PropertyForm from "@/components/dashboard/PropertyForm";
import { getSession } from "@/lib/auth";
import { getPropertyBySlug } from "@/lib/site-data";

export default async function DashboardEditPropertyPage({ params }) {
  const session = await getSession();
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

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
      <div className="mb-4">
        <Link href="/dashboard/properties" className="btn btn-outline-secondary d-inline-flex align-items-center">
          <FiArrowLeft size={16} aria-hidden="true" className="mr-2" />
          <span>Back to properties</span>
        </Link>
      </div>
      <PropertyForm property={property} redirectTo="/dashboard/properties" />
    </DashboardShell>
  );
}
