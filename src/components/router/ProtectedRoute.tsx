import { Navigate, Outlet } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { PATHS } from "@/utils/consts";
import { useAppSelector } from "@/hooks/useAppSelector";
import { isAuthorized } from "@/store/auth/authSlice";

const ProtectedRoute = () => {
  const authorized = useAppSelector(isAuthorized);

  if (!authorized) {
    return <Navigate to={PATHS.LOGIN} replace />;
  }

  // Regular protected route with Layout (includes Sidebar)
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
};

export default ProtectedRoute;
