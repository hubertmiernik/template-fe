import {
  LayoutDashboard,
  FolderKanban,
  Users,
  BarChart3,
  Settings,
  HelpCircle,
  User,
  LogOut,
  Plus,
} from "lucide-react";
import type { SidebarMenuItems } from "./types";

export const exampleMenuItems: SidebarMenuItems = {
  top: [
    {
      name: "New Project",
      icon: Plus,
      action: "new-project",
    },
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      link: "/dashboard",
    },
    {
      name: "Projects",
      icon: FolderKanban,
      link: "/projects",
      subMenus: [
        {
          name: "All Projects",
          link: "/projects/all",
        },
        {
          name: "Active",
          link: "/projects/active",
          badge: 5,
        },
        {
          name: "Archived",
          link: "/projects/archived",
        },
      ],
    },
    {
      name: "Team",
      icon: Users,
      link: "/team",
      subMenus: [
        {
          name: "Members",
          link: "/team/members",
        },
        {
          name: "Invitations",
          link: "/team/invitations",
          badge: 2,
        },
      ],
    },
    {
      name: "Analytics",
      icon: BarChart3,
      link: "/analytics",
    },
  ],
  bottom: [
    {
      name: "Settings",
      icon: Settings,
      link: "/settings",
    },
    {
      name: "Help",
      icon: HelpCircle,
      link: "/help",
    },
    {
      name: "Profile",
      icon: User,
      link: "/profile",
    },
    {
      name: "Logout",
      icon: LogOut,
      action: "logout",
      className: "mt-2",
    },
  ],
};
