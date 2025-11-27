import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import type { SidebarProps, SidebarMenuItem as MenuItem } from "./types";
import SidebarMenuItemComponent from "./SidebarMenuItem";
import { ChevronLeft } from "lucide-react";
import { Text } from "@/components/ui/text.tsx";
import { useAppDispatch } from "@/hooks/useAppDispatch";
import { useAppSelector } from "@/hooks/useAppSelector";
import {
  toggleSidebar,
  setIsSidebarHover,
  toggleExpandedMenu,
  resetExpandedMenus,
  selectSidebarOpen,
  selectSidebarHover,
  selectExpandedMenus,
} from "@/store/sidebar/sidebarSlice";

// Simple logo components for demonstration
const ExpandedLogo = () => (
  <div className="flex items-center gap-2">
    <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
      <Text type="body" weight="bold" className="text-primary-foreground">
        R
      </Text>
    </div>
    <Text type="body" weight="semibold">
      Raidoo
    </Text>
  </div>
);

const CollapsedLogo = () => (
  <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
    <Text type="body" weight="bold" className="text-primary-foreground">
      R
    </Text>
  </div>
);

const Sidebar = ({
  logo = {
    expanded: <ExpandedLogo />,
    collapsed: <CollapsedLogo />,
  },
  menuItems,
  onNavigate,
  onAction,
  className,
  children,
}: SidebarProps) => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector(selectSidebarOpen);
  const isHovering = useAppSelector(selectSidebarHover);
  const expandedMenus = useAppSelector(selectExpandedMenus);
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  // Track route changes
  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener("popstate", handleLocationChange);
    return () => window.removeEventListener("popstate", handleLocationChange);
  }, []);

  const isActiveLink = (link?: string) => currentPath === link;

  const isSubmenuActive = (subMenus?: MenuItem["subMenus"]) =>
    subMenus ? subMenus.some((subMenu) => isActiveLink(subMenu.link)) : false;

  const handleMenuClick = (menu: MenuItem) => {
    if (menu.subMenus && isOpen) {
      // Toggle submenu accordion
      dispatch(toggleExpandedMenu(menu.name));
    } else if (menu.link) {
      // Navigate to link
      dispatch(resetExpandedMenus());
      if (onNavigate) {
        onNavigate(menu.link);
      } else {
        window.location.pathname = menu.link;
      }
      setCurrentPath(menu.link);
    } else if (menu.action) {
      // Execute action
      onAction?.(menu.action);
    }
  };

  const handleToggleSidebar = () => {
    dispatch(resetExpandedMenus());
    dispatch(toggleSidebar());
  };

  const submenuAnimation = {
    initial: { height: 0, opacity: 0 },
    animate: { height: "auto", opacity: 1 },
    exit: { height: 0, opacity: 0 },
    transition: { duration: 0.2, ease: [0.42, 0, 0.58, 1] as const },
  };

  const renderMenuItem = (menu: MenuItem, idx: number) => {
    const active =
      isActiveLink(menu.link) ||
      (menu.subMenus && isSubmenuActive(menu.subMenus));

    return (
      <div key={idx} className={menu.className}>
        <SidebarMenuItemComponent
          menu={menu}
          isOpen={isOpen}
          isActive={isActiveLink(menu.link)}
          isParentActive={active}
          isExpanded={expandedMenus[menu.name] || false}
          currentPath={currentPath}
          onMenuClick={handleMenuClick}
          onNavigate={onNavigate}
        />
        {menu.subMenus && isOpen && (
          <AnimatePresence initial={false}>
            {expandedMenus[menu.name] && (
              <motion.div
                className="overflow-hidden bg-accent/30 rounded-b-md p-1"
                initial={submenuAnimation.initial}
                animate={submenuAnimation.animate}
                exit={submenuAnimation.exit}
                transition={submenuAnimation.transition}
              >
                <SubMenu menu={menu} />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    );
  };

  const SubMenu = ({ menu }: { menu: MenuItem }) => {
    if (!menu.subMenus) return null;
    return (
      <>
        {menu.subMenus.map((subMenu, index) => (
          <div
            key={index}
            role="button"
            tabIndex={0}
            className={cn(
              "hover:bg-accent h-9 p-2 rounded-md flex items-center justify-between cursor-pointer",
              isActiveLink(subMenu.link) && "bg-accent",
            )}
            onClick={() => {
              if (onNavigate) {
                onNavigate(subMenu.link);
              } else {
                window.location.pathname = subMenu.link;
              }
              setCurrentPath(subMenu.link);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                if (onNavigate) {
                  onNavigate(subMenu.link);
                } else {
                  window.location.pathname = subMenu.link;
                }
                setCurrentPath(subMenu.link);
              }
            }}
          >
            <span
              className={cn(
                "text-sm text-muted-foreground transition-all duration-200 ml-1",
                isActiveLink(subMenu.link) && "text-foreground font-medium",
              )}
            >
              {subMenu.name}
            </span>
            {subMenu.badge && (
              <div className="bg-destructive text-destructive-foreground text-xs rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                {subMenu.badge}
              </div>
            )}
          </div>
        ))}
      </>
    );
  };

  return (
    <motion.div
      initial={{ width: isOpen ? "230px" : "62px" }}
      animate={{ width: isOpen ? "230px" : "62px" }}
      transition={{ duration: 0.3, ease: [0.42, 0, 0.58, 1] }}
      className={cn(
        "h-full overflow-hidden p-[10px] flex flex-col flex-shrink-0 border-r border-border",
        className,
      )}
      onMouseEnter={() => dispatch(setIsSidebarHover(true))}
      onMouseLeave={() => dispatch(setIsSidebarHover(false))}
    >
      <div className="flex-1 overflow-y-auto min-h-0 flex flex-col">
        {/* Logo */}
        <div className="flex items-center mb-4 h-8 flex-shrink-0">
          <div className="ml-1 flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={isOpen ? "expanded" : "collapsed"}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3, ease: [0.42, 0, 0.58, 1] }}
                className="flex items-center"
              >
                {isOpen ? logo.expanded : logo.collapsed}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Collapse toggle button */}
        <div className="flex items-center justify-center mb-4 h-8 flex-shrink-0">
          <AnimatePresence>
            {isHovering && (
              <motion.div
                key="collapse-icon"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
                className="cursor-pointer flex items-center justify-center"
                onClick={handleToggleSidebar}
              >
                <ChevronLeft
                  size={20}
                  className={cn(
                    "text-gray-400 hover:text-gray-600 transition-all duration-200",
                    !isOpen && "rotate-180",
                  )}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Top menu items */}
        <div className="flex flex-col gap-1">
          {menuItems.top.map((menu, idx) => renderMenuItem(menu, idx))}
        </div>
      </div>

      {/* Bottom section */}
      <div className="flex-shrink-0">
        {/* Bottom menu items */}
        <div className="flex flex-col gap-1">
          {menuItems.bottom.map((menu, idx) => renderMenuItem(menu, idx))}
        </div>

        {/* Optional children slot */}
        {children}
      </div>
    </motion.div>
  );
};

export default Sidebar;
