import { Home, Settings, User, LogOut, Palette } from "lucide-react";
import type { SidebarMenuItems } from "./types";
import { PATHS } from "@/utils/consts";

export const ACTIONS = {
  LOGOUT: "logout",
} as const;

export const menuItems: SidebarMenuItems = {
  top: [
    {
      name: "Dashboard",
      icon: Home,
      link: PATHS.DASHBOARD,
    },
    {
      name: "Profile",
      icon: User,
      link: PATHS.PROFILE,
    },
    {
      name: "Settings",
      icon: Settings,
      link: PATHS.SETTINGS,
    },
    {
      name: "Design System",
      icon: Palette,
      link: PATHS.DESIGN_SYSTEM,
    },
  ],
  bottom: [
    {
      name: "Logout",
      icon: LogOut,
      action: ACTIONS.LOGOUT,
    },
  ],
};
