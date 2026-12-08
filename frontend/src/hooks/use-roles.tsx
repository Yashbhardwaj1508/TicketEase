import { useEffect, useState } from "react";
import { useAuth } from "../context/auth-context";
import { getCurrentUser } from "../lib/api";

interface UseRolesReturn {
  isLoading: boolean;
  roles: string[];
  isAdmin: boolean;
  isOrganizer: boolean;
  isAttendee: boolean;
  isStaff: boolean;
}

export const useRoles = (): UseRolesReturn => {
  const { isLoading: isAuthLoading, user } = useAuth();

  const [isLoading, setIsLoading] = useState(true);
  const [roles, setRoles] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;

    const fetchRoles = async () => {
      if (isAuthLoading) {
        setIsLoading(true);
        return;
      }

      if (!user?.access_token) {
        setRoles([]);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);

      try {
        const currentUser = await getCurrentUser(user.access_token);

        if (!cancelled) {
          const normalizedRoles = currentUser.roles.map((role) =>
            role.startsWith("ROLE_") ? role : `ROLE_${role}`,
          );

          setRoles(normalizedRoles);
        }
      } catch (error) {
        console.error("Error fetching user roles:", error);

        if (!cancelled) {
          setRoles([]);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchRoles();

    return () => {
      cancelled = true;
    };
  }, [isAuthLoading, user?.access_token]);

  return {
    isLoading,
    roles,
    isAdmin: roles.includes("ROLE_ADMIN"),
    isOrganizer: roles.includes("ROLE_ORGANIZER"),
    isAttendee: roles.includes("ROLE_ATTENDEE"),
    isStaff: roles.includes("ROLE_STAFF"),
  };
};
