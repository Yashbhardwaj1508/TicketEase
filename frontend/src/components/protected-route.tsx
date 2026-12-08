import { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";
import { useFirebaseAuth } from "../context/auth-context";

interface ProtectedRouteProperties {
  children: ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProperties> = ({ children }) => {
  const { isLoading, user } = useFirebaseAuth();
  const location = useLocation();

  if (isLoading) return <p>Loading...</p>;

  if (!user) {
    localStorage.setItem("redirectPath", location.pathname + location.search);
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;

