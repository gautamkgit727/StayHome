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
      <PropertyForm redirectTo="/dashboard/properties" />
    </DashboardShell>
  );
}
