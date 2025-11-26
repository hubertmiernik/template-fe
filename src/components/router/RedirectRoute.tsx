import { Navigate } from "react-router-dom";
import { useAppSelector } from "@/hooks/useAppSelector";
import { isAuthorized } from "@/store/auth/authSlice";
import { PATHS } from "@/utils/consts";

const RedirectRoute = () => {
  const authorized = useAppSelector(isAuthorized);

  return authorized ? (
    <Navigate to={PATHS.DASHBOARD} replace />
  ) : (
    <Navigate to={PATHS.LOGIN} replace />
  );
};

export default RedirectRoute;
