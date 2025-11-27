import { motion } from "motion/react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import type { SidebarMenuItem as MenuItem } from "./types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

interface SidebarMenuItemProps {
  menu: MenuItem;
  isOpen: boolean;
  isActive?: boolean;
  isParentActive?: boolean;
  isExpanded: boolean;
  currentPath: string;
  onMenuClick: (menu: MenuItem) => void;
  onNavigate?: (path: string) => void;
}

const SidebarMenuItemComponent = ({
  menu,
  isOpen,
  isParentActive,
  isExpanded,
  currentPath,
  onMenuClick,
  onNavigate,
}: SidebarMenuItemProps) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const isActiveLink = (link?: string) => currentPath === link;

  const handleClick = () => {
    onMenuClick(menu);
    if (!isOpen && menu.subMenus) {
      setDropdownOpen(true);
    }
  };

  const handleOpenChange = (open: boolean) => {
    if (!isOpen) {
      setDropdownOpen(open);
    } else {
      setDropdownOpen(false);
    }
  };

  const isPrimaryButton = menu.variant === "primary";

  const buttonContent = (
    <div
      role="button"
      tabIndex={0}
      className={cn(
        "group relative border border-transparent h-9 rounded-md p-2.5 flex items-center cursor-pointer overflow-hidden transition-all duration-200 focus:outline-none",
        menu.className,
        // Primary button styling
        isPrimaryButton && [
          "bg-primary text-primary-foreground hover:bg-primary/90",
          (isParentActive || isExpanded) && "bg-primary border-primary",
        ],
        // Default button styling
        !isPrimaryButton && [
          "hover:bg-accent hover:text-accent-foreground",
          (isParentActive || isExpanded) && "bg-accent/50 border-border",
        ],
        isExpanded && "rounded-b-none",
      )}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      <div className="relative z-10">
        <menu.icon
          size={20}
          className={cn(
            "transition-all duration-200 mr-2",
            // Primary button icon styling
            isPrimaryButton && "text-primary-foreground",
            // Default button icon styling
            !isPrimaryButton && [
              "text-muted-foreground group-hover:text-foreground",
              isParentActive && "text-foreground",
            ],
          )}
        />
      </div>
      <div className="relative z-10 overflow-hidden flex-1">
        <motion.div
          initial={{
            opacity: isOpen ? 1 : 0,
            x: isOpen ? 0 : -120,
            filter: isOpen ? "blur(0px)" : "blur(4px)",
          }}
          animate={{
            opacity: isOpen ? 1 : 0,
            x: isOpen ? 0 : -120,
            filter: isOpen ? "blur(0px)" : "blur(4px)",
          }}
          transition={{ duration: 0.3, ease: [0.42, 0, 0.58, 1] }}
          className="flex items-center"
        >
          <span
            className={cn(
              "transition-all duration-100 whitespace-nowrap text-sm",
              // Primary button text styling
              isPrimaryButton && "text-primary-foreground font-medium",
              // Default button text styling
              !isPrimaryButton && [
                "text-foreground",
                isParentActive && "font-medium",
              ],
            )}
          >
            {menu.name}
          </span>
          {menu.badge && (
            <div className="ml-2 bg-destructive text-destructive-foreground text-xs rounded-full min-w-[20px] h-5 flex items-center justify-center px-1.5">
              {menu.badge}
            </div>
          )}
          {menu.subMenus && (
            <div className="ml-auto">
              {isExpanded ? (
                <ChevronUp
                  size={16}
                  className={cn(
                    "transition-all duration-200",
                    isPrimaryButton && "text-primary-foreground",
                    !isPrimaryButton && "text-muted-foreground",
                  )}
                />
              ) : (
                <ChevronDown
                  size={16}
                  className={cn(
                    "transition-all duration-200",
                    isPrimaryButton && "text-primary-foreground",
                    !isPrimaryButton && "text-muted-foreground",
                  )}
                />
              )}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );

  return (
    <DropdownMenu open={dropdownOpen} onOpenChange={handleOpenChange}>
      <TooltipProvider>
        <Tooltip disableHoverableContent>
          <TooltipTrigger asChild>
            <DropdownMenuTrigger asChild>{buttonContent}</DropdownMenuTrigger>
          </TooltipTrigger>
          {!isOpen && (
            <TooltipContent side="right" sideOffset={4}>
              {menu.name}
            </TooltipContent>
          )}
        </Tooltip>
      </TooltipProvider>
      {menu.subMenus && !isOpen && (
        <DropdownMenuContent
          side="right"
          sideOffset={10}
          align="start"
          alignOffset={-6}
          className="w-[170px]"
        >
          {menu.subMenus.map((subMenu, index) => (
            <DropdownMenuItem key={index} asChild>
              <div
                role="button"
                tabIndex={0}
                className={cn(
                  "hover:bg-accent rounded-md h-9 p-2 flex items-center cursor-pointer",
                  isActiveLink(subMenu.link) && "bg-accent",
                )}
                onClick={() => onNavigate?.(subMenu.link)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onNavigate?.(subMenu.link);
                  }
                }}
              >
                <span
                  className={cn(
                    "text-sm text-muted-foreground transition-all duration-200 ml-2",
                    isActiveLink(subMenu.link) && "text-foreground font-medium",
                  )}
                >
                  {subMenu.name}
                </span>
                {subMenu.badge && (
                  <div className="ml-auto bg-destructive text-destructive-foreground text-xs rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                    {subMenu.badge}
                  </div>
                )}
              </div>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      )}
    </DropdownMenu>
  );
};

export default SidebarMenuItemComponent;
