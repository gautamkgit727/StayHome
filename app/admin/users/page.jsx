import DashboardShell from "@/components/dashboard/DashboardShell";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { users } from "@/lib/site-data";

export default function AdminUsersPage() {
  const standardUsers = users.filter((user) => user.role === "user");

  return (
    <DashboardShell
      role="admin"
      section="users"
      title="User Management"
      description="Monitor customer accounts and keep user access healthy across the platform."
    >
      <div className="bg-white shadow-sm rounded p-4">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {standardUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td><StatusBadge status={user.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
}
