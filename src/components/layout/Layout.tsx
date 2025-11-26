import type { ReactNode } from "react";
import Sidebar from "@/components/sidebar/Sidebar";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "@/hooks/useAppDispatch";
import { logout } from "@/store/auth/authSlice";
import { menuItems, ACTIONS } from "@/components/sidebar/menuItems";
import { PATHS } from "@/utils/consts";
import { Header } from "./Header";

const Layout = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const handleNavigate = (link: string) => {
    navigate(link);
  };

  const handleAction = (action: string) => {
    if (action === ACTIONS.LOGOUT) {
      dispatch(logout());
      navigate(PATHS.LOGIN);
    }
  };

  return (
    <div className="flex h-screen">
      <Sidebar
        menuItems={menuItems}
        onNavigate={handleNavigate}
        onAction={handleAction}
      />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 overflow-auto p-8">{children}</main>
      </div>
    </div>
  );
};

export default Layout;
