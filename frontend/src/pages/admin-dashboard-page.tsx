import { useCallback, useEffect, useState } from "react";
import NavBar from "@/components/nav-bar";
import { useAuth } from "@/context/auth-context";
import { AdminUser, listAdminUsers, updateUserRoles } from "@/lib/api";

const AVAILABLE_ROLES = ["ATTENDEE", "ORGANIZER", "STAFF", "ADMIN"];

const AdminDashboardPage: React.FC = () => {
  const { user } = useAuth();

  const [users, setUsers] = useState<AdminUser[]>([]);
  const [selectedRoles, setSelectedRoles] = useState<Record<string, string[]>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [savingUserId, setSavingUserId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadUsers = useCallback(async () => {
    if (!user?.access_token) return;

    setIsLoading(true);
    setError("");

    try {
      const result = await listAdminUsers(user.access_token);
      setUsers(result);

      const roleSelections: Record<string, string[]> = {};
      result.forEach((item) => {
        roleSelections[item.id] = item.roles;
      });
      setSelectedRoles(roleSelections);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load users");
    } finally {
      setIsLoading(false);
    }
  }, [user?.access_token]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const toggleRole = (userId: string, role: string) => {
    setSelectedRoles((previous) => {
      const current = previous[userId] || [];
      const updated = current.includes(role)
        ? current.filter((item) => item !== role)
        : [...current, role];

      return { ...previous, [userId]: updated };
    });
  };

  const saveRoles = async (userId: string) => {
    if (!user?.access_token) return;

    setSavingUserId(userId);
    setError("");
    setMessage("");

    try {
      const updatedUser = await updateUserRoles(
        user.access_token,
        userId,
        selectedRoles[userId] || [],
      );

      setUsers((previous) =>
        previous.map((item) =>
          item.id === userId ? updatedUser : item,
        ),
      );

      setSelectedRoles((previous) => ({
        ...previous,
        [userId]: updatedUser.roles,
      }));

      setMessage(`Roles updated successfully for ${updatedUser.email}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to update roles");
    } finally {
      setSavingUserId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <NavBar />

      <main className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-gray-600 mb-6">
          Manage TicketEase users and their roles.
        </p>

        {error && (
          <div className="mb-4 rounded-lg border border-red-300 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {message && (
          <div className="mb-4 rounded-lg border border-green-300 bg-green-50 p-4 text-green-700">
            {message}
          </div>
        )}

        <div className="rounded-lg bg-white border p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-semibold">User Management</h2>
            <button
              onClick={loadUsers}
              disabled={isLoading}
              className="rounded-md border px-4 py-2 hover:bg-gray-50 disabled:opacity-50"
            >
              Refresh
            </button>
          </div>

          {isLoading ? (
            <p className="text-gray-600">Loading users...</p>
          ) : users.length === 0 ? (
            <p className="text-gray-600">No users found.</p>
          ) : (
            <div className="space-y-5">
              {users.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border p-4"
                >
                  <div className="mb-4">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm text-gray-600">{item.email}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      Current roles: {item.roles.join(", ")}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-4 mb-4">
                    {AVAILABLE_ROLES.map((role) => (
                      <label
                        key={role}
                        className="flex items-center gap-2 text-sm"
                      >
                        <input
                          type="checkbox"
                          checked={(selectedRoles[item.id] || []).includes(role)}
                          onChange={() => toggleRole(item.id, role)}
                        />
                        {role}
                      </label>
                    ))}
                  </div>

                  <button
                    onClick={() => saveRoles(item.id)}
                    disabled={
                      savingUserId === item.id ||
                      JSON.stringify([...(selectedRoles[item.id] || [])].sort()) ===
                        JSON.stringify([...item.roles].sort())
                    }
                    className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                  >
                    {savingUserId === item.id ? "Saving..." : "Save Roles"}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboardPage;
