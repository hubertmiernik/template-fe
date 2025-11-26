import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export interface SidebarSubmenu {
  name: string;
  link: string;
  badge?: number | string;
}

export interface SidebarMenuItem {
  name: string;
  icon: LucideIcon;
  link?: string;
  action?: string;
  subMenus?: SidebarSubmenu[];
  className?: string;
  badge?: number | string;
  variant?: "default" | "primary";
}

export interface SidebarMenuItems {
  top: SidebarMenuItem[];
  bottom: SidebarMenuItem[];
}

export interface SidebarLogo {
  expanded: ReactNode;
  collapsed: ReactNode;
}

export interface SidebarProps {
  logo?: SidebarLogo;
  menuItems: SidebarMenuItems;
  onNavigate?: (path: string) => void;
  onAction?: (actionId: string) => void;
  className?: string;
  children?: ReactNode;
}
