import { useEffect } from "react";
import { useRoles } from "@/hooks/use-roles";
import { useNavigate } from "react-router";

const DashboardPage: React.FC = () => {
  const { isLoading, isAdmin, isOrganizer, isStaff } = useRoles();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoading) return;

    if (isAdmin) {
      navigate("/dashboard/admin", { replace: true });
    } else if (isOrganizer) {
      navigate("/dashboard/events", { replace: true });
    } else if (isStaff) {
      navigate("/dashboard/validate-qr", { replace: true });
    } else {
      navigate("/dashboard/tickets", { replace: true });
    }
  }, [isLoading, isAdmin, isOrganizer, isStaff, navigate]);

  return <p>Loading...</p>;
};

export default DashboardPage;
