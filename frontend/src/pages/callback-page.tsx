
import { useEffect } from "react";
import { useAuth } from "../context/auth-context";
import { useNavigate } from "react-router";

const CallbackPage: React.FC = () => {
  const { isLoading, isAuthenticated, error } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoading) return;

    if (isAuthenticated) {
      const redirectPath = localStorage.getItem("redirectPath");
      localStorage.removeItem("redirectPath");
      navigate(redirectPath || "/");
    }
  }, [isLoading, isAuthenticated, navigate]);

  if (isLoading) {
    return <p>Processing login...</p>;
  }

  if (error) {
    return <p>Login Error: {error.message}</p>;
  }

  if (!isAuthenticated) {
    return <p>Login failed. Not authenticated.</p>;
  }

  return <p>Completing login...</p>;
};

export default CallbackPage;

