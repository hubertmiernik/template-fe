import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "@/hooks/useAppSelector";
import { isAuthorized } from "@/store/auth/authSlice";
import { PATHS } from "@/utils/consts";

const PublicRoute = () => {
  const authorized = useAppSelector(isAuthorized);

  // If already authorized, redirect to dashboard
  return authorized ? <Navigate to={PATHS.DASHBOARD} replace /> : <Outlet />;
};

export default PublicRoute;
