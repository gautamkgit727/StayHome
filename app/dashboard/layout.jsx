import { requireRole } from "@/lib/auth";

export default async function DashboardLayout({ children }) {
  await requireRole("vendor");
  return children;
}
