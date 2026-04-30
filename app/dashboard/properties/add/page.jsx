import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import DashboardShell from "@/components/dashboard/DashboardShell";
import PropertyForm from "@/components/dashboard/PropertyForm";

export default function DashboardAddPropertyPage() {
  return (
    <DashboardShell
      role="vendor"
      section="add-property"
      title="Add Property"
      description="Create a new property draft. New submissions are prepared to enter the pending admin approval queue."
    >
      <div className="mb-4">
        <Link href="/dashboard/properties" className="btn btn-outline-secondary d-inline-flex align-items-center">
          <FiArrowLeft size={16} aria-hidden="true" className="mr-2" />
          <span>Back to properties</span>
        </Link>
      </div>
      <PropertyForm redirectTo="/dashboard/properties" />
    </DashboardShell>
  );
}
