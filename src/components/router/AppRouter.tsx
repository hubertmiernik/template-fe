import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { PATHS } from "@/utils/consts";
import RedirectRoute from "@/components/router/RedirectRoute";
import ProtectedRoute from "@/components/router/ProtectedRoute";
import PublicRoute from "@/components/router/PublicRoute";
import PageLoader from "@/components/router/PageLoader";

// Lazy loading for better performance
const LoginPage = lazy(() => import("@/pages/auth/LoginPage"));
const RegisterPage = lazy(() => import("@/pages/auth/RegisterPage"));
const RequestPasswordResetPage = lazy(() => import("@/pages/auth/RequestPasswordResetPage"));
const PasswordResetPage = lazy(() => import("@/pages/auth/PasswordResetPage"));
const VerifyEmailPage = lazy(() => import("@/pages/auth/VerifyEmailPage"));
const DashboardPage = lazy(() => import("@/pages/dashboard/DashboardPage"));
const SettingsPage = lazy(() => import("@/pages/settings/SettingsPage"));
const ProfilePage = lazy(() => import("@/pages/profile/ProfilePage"));
const DesignSystemPage = lazy(() => import("@/pages/design-system/DesignSystemPage"));

const routes = {
  protectedRoutes: [
    { path: PATHS.DASHBOARD, element: <DashboardPage /> },
    { path: PATHS.SETTINGS, element: <SettingsPage /> },
    { path: PATHS.PROFILE, element: <ProfilePage /> },
    { path: PATHS.DESIGN_SYSTEM, element: <DesignSystemPage /> },
  ],
  publicRoutes: [
    { path: PATHS.LOGIN, element: <LoginPage /> },
    { path: PATHS.REGISTER, element: <RegisterPage /> },
    { path: PATHS.REQUEST_PASSWORD_RESET, element: <RequestPasswordResetPage /> },
    { path: PATHS.PASSWORD_RESET, element: <PasswordResetPage /> },
    { path: PATHS.VERIFY_EMAIL, element: <VerifyEmailPage /> },
  ],
};

const AppRouter = () => {
  return (
    <Router>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Protected routes with Layout (includes Sidebar) */}
          <Route element={<ProtectedRoute />}>
            {routes.protectedRoutes.map(({ path, element }) => (
              <Route key={path} path={path} element={element} />
            ))}
          </Route>

          {/* Public routes (no Sidebar) */}
          <Route element={<PublicRoute />}>
            {routes.publicRoutes.map(({ path, element }) => (
              <Route key={path} path={path} element={element} />
            ))}
          </Route>

          {/* Catch-all redirect */}
          <Route path="*" element={<RedirectRoute />} />
        </Routes>
      </Suspense>
    </Router>
  );
};

export default AppRouter;
