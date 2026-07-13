import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../features/auth/context/useAuth";

export function ProtectedRoute() {
  const { signedIn } = useAuth();
  return signedIn ? <Outlet /> : <Navigate to="/login" replace />;
}
